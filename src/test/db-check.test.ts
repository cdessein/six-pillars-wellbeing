import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ queryDatabase: vi.fn() }));
vi.mock("@/lib/db.server", () => ({ queryDatabase: mocks.queryDatabase }));

const KEYS = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD", "DB_TEST_TOKEN"];
const saved = Object.fromEntries(KEYS.map((k) => [k, process.env[k]]));
const TOKEN = "t".repeat(40);

function configure() {
  Object.assign(process.env, {
    DB_HOST: "127.0.0.1", DB_PORT: "3306", DB_NAME: "testdb",
    DB_USER: "gebruiker", DB_PASSWORD: "test-geheim", DB_TEST_TOKEN: TOKEN,
  });
}

beforeEach(() => {
  vi.resetModules();
  mocks.queryDatabase.mockReset();
  for (const k of KEYS) delete process.env[k];
});
afterEach(() => {
  for (const k of KEYS) (saved[k] === undefined ? delete process.env[k] : (process.env[k] = saved[k]));
});

async function call(auth?: string) {
  const { isAuthorized, runDbCheck } = await import("@/lib/db-check.server");
  if (!isAuthorized(auth ?? null)) return { status: 404 as const };
  return { status: 200 as const, body: await runDbCheck() };
}

describe("tijdelijke databaseverbindingstest", () => {
  it("is uitgeschakeld zonder ingesteld token", async () => {
    configure();
    delete process.env["DB_TEST_TOKEN"];
    expect((await call(`Bearer ${TOKEN}`)).status).toBe(404);
    expect(mocks.queryDatabase).not.toHaveBeenCalled();
  });

  it("is uitgeschakeld met een te kort token", async () => {
    configure();
    process.env["DB_TEST_TOKEN"] = "kort";
    expect((await call("Bearer kort")).status).toBe(404);
  });

  it.each([undefined, "", "Bearer fout", `Basic ${TOKEN}`, `Bearer ${TOKEN}x`, TOKEN])(
    "weigert ontbrekend of verkeerd token (%s)",
    async (auth) => {
      configure();
      expect((await call(auth)).status).toBe(404);
      expect(mocks.queryDatabase).not.toHaveBeenCalled();
    },
  );

  it("meldt ontbrekende configuratie zonder query", async () => {
    configure();
    delete process.env["DB_PASSWORD"];
    const res = await call(`Bearer ${TOKEN}`);
    expect(res.body?.status).toBe("DATABASE_CONFIGURATION_MISSING");
    expect(mocks.queryDatabase).not.toHaveBeenCalled();
  });

  it("meldt een mislukte verbinding", async () => {
    configure();
    mocks.queryDatabase.mockResolvedValue(null);
    expect((await call(`Bearer ${TOKEN}`)).body?.status).toBe("DATABASE_CONNECTION_FAILED");
  });

  it("meldt een geslaagde verbinding met alleen het aantal migraties", async () => {
    configure();
    mocks.queryDatabase
      .mockResolvedValueOnce([{ database_connected: 1 }])
      .mockResolvedValueOnce([{ aantal: 2 }]);
    const res = await call(`Bearer ${TOKEN}`);
    expect(res.body).toEqual({ status: "DATABASE_CONNECTED", migraties: 2, nodeRuntime: true });
    expect(mocks.queryDatabase.mock.calls.map((c) => c[0])).toEqual([
      "SELECT 1 AS database_connected",
      "SELECT COUNT(*) AS aantal FROM schema_migraties",
    ]);
    const json = JSON.stringify(res.body);
    for (const geheim of ["127.0.0.1", "testdb", "gebruiker", "test-geheim", TOKEN]) {
      expect(json).not.toContain(geheim);
    }
  });

  describe("diagnose-redencode", () => {
    async function reden(auth: string | null) {
      const { authorizationFailure } = await import("@/lib/db-check.server");
      return authorizationFailure(auth);
    }
    it("token-niet-ingesteld", async () => {
      configure();
      delete process.env["DB_TEST_TOKEN"];
      expect(await reden(`Bearer ${TOKEN}`)).toBe("token-niet-ingesteld");
    });
    it("token-te-kort", async () => {
      configure();
      process.env["DB_TEST_TOKEN"] = "kort";
      expect(await reden("Bearer kort")).toBe("token-te-kort");
    });
    it.each([null, "", `Basic ${TOKEN}`, TOKEN, "Bearer "])("header-ontbreekt (%s)", async (auth) => {
      configure();
      expect(await reden(auth)).toBe("header-ontbreekt");
    });
    it("token-onjuist", async () => {
      configure();
      expect(await reden(`Bearer ${TOKEN}x`)).toBe("token-onjuist");
    });
    it("geldig token geeft geen redencode", async () => {
      configure();
      expect(await reden(`Bearer ${TOKEN}`)).toBeNull();
    });
  });
});
