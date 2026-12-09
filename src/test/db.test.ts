import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createPool: vi.fn(),
  execute: vi.fn(),
}));

vi.mock("mysql2/promise", () => ({ createPool: mocks.createPool }));

const ENV_KEYS = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD"] as const;
const originalEnvironment = Object.fromEntries(
  ENV_KEYS.map((key) => [key, process.env[key]]),
) as Record<(typeof ENV_KEYS)[number], string | undefined>;

function configureDatabase() {
  process.env["DB_HOST"] = "127.0.0.1";
  process.env["DB_PORT"] = "3306";
  process.env["DB_NAME"] = "sanitas_berichten";
  process.env["DB_USER"] = "sanitas_app";
  process.env["DB_PASSWORD"] = "test-geheim";
}

beforeEach(() => {
  vi.resetModules();
  mocks.createPool.mockReset();
  mocks.execute.mockReset();
  mocks.createPool.mockReturnValue({ execute: mocks.execute });
  for (const key of ENV_KEYS) delete process.env[key];
});

afterEach(() => {
  for (const key of ENV_KEYS) {
    const value = originalEnvironment[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  vi.restoreAllMocks();
});

describe("server-side databasebasis", () => {
  it.each(ENV_KEYS)("maakt geen verbinding zonder %s", async (missingKey) => {
    configureDatabase();
    delete process.env[missingKey];
    const { queryDatabase } = await import("@/lib/db.server");

    await expect(queryDatabase("SELECT 1 AS database_connected")).resolves.toBeNull();
    expect(mocks.createPool).not.toHaveBeenCalled();
  });

  it("weigert een ongeldige poort zonder een verbinding te maken", async () => {
    configureDatabase();
    process.env["DB_PORT"] = "niet-numeriek";
    const { queryDatabase } = await import("@/lib/db.server");

    await expect(queryDatabase("SELECT 1 AS database_connected")).resolves.toBeNull();
    expect(mocks.createPool).not.toHaveBeenCalled();
  });

  it("gebruikt parameters en hergebruikt de server-side pool", async () => {
    configureDatabase();
    const rows = [{ id: 1, titel: "Testbericht" }];
    mocks.execute.mockResolvedValue([rows, []]);
    const { queryDatabase } = await import("@/lib/db.server");

    await expect(queryDatabase("SELECT id, titel FROM berichten WHERE status = ?", ["gepubliceerd"]))
      .resolves.toEqual(rows);
    await queryDatabase("SELECT id, titel FROM berichten WHERE status = ?", ["gepubliceerd"]);

    expect(mocks.createPool).toHaveBeenCalledTimes(1);
    expect(mocks.execute).toHaveBeenNthCalledWith(
      1,
      "SELECT id, titel FROM berichten WHERE status = ?",
      ["gepubliceerd"],
    );
    expect(mocks.createPool).toHaveBeenCalledWith(
      expect.objectContaining({ multipleStatements: false, timezone: "Z" }),
    );
  });

  it("valt veilig terug zonder databasedetails of geheimen te loggen", async () => {
    configureDatabase();
    mocks.execute.mockRejectedValue(new Error("Verbinding met test-geheim mislukt"));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { queryDatabase } = await import("@/lib/db.server");

    await expect(queryDatabase("SELECT id FROM berichten")).resolves.toBeNull();
    expect(errorSpy).toHaveBeenCalledExactlyOnceWith("Berichtendatabase: ophalen mislukt.");
    expect(JSON.stringify(errorSpy.mock.calls)).not.toContain("test-geheim");
  });
});
