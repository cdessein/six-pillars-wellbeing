// TIJDELIJK: verbindingstest voor de Hostinger-testapp. Verwijderen na de geslaagde test.
import { createHash, timingSafeEqual } from "node:crypto";
import type { RowDataPacket } from "mysql2/promise";
import { queryDatabase } from "./db.server";

const DB_KEYS = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD"] as const;
const MIN_TOKEN_LENGTH = 32;

export type DbCheckStatus =
  | "DATABASE_CONNECTED"
  | "DATABASE_CONNECTION_FAILED"
  | "DATABASE_CONFIGURATION_MISSING";

export type DbCheckResult = { status: DbCheckStatus; migraties?: number; nodeRuntime: boolean };

export type DbCheckRejection =
  | "token-niet-ingesteld"
  | "token-te-kort"
  | "header-ontbreekt"
  | "token-onjuist";

/**
 * TIJDELIJKE DIAGNOSE: geeft alleen een vaste redencode terug, nooit waarden of lengtes.
 * Constante-tijdvergelijking; zonder (voldoende lang) ingesteld token is de route uitgeschakeld.
 */
export function authorizationFailure(authorizationHeader: string | null): DbCheckRejection | null {
  const expected = process.env["DB_TEST_TOKEN"];
  if (!expected) return "token-niet-ingesteld";
  if (expected.length < MIN_TOKEN_LENGTH) return "token-te-kort";
  const match = /^Bearer (.+)$/.exec(authorizationHeader ?? "");
  const given = match?.[1] ?? "";
  if (!given) return "header-ontbreekt";
  const a = createHash("sha256").update(given, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b) ? null : "token-onjuist";
}

export function isAuthorized(authorizationHeader: string | null): boolean {
  return authorizationFailure(authorizationHeader) === null;
}

export async function runDbCheck(): Promise<DbCheckResult> {
  const nodeRuntime = typeof process !== "undefined" && typeof process.versions?.node === "string";
  if (DB_KEYS.some((key) => !process.env[key]?.trim())) {
    return { status: "DATABASE_CONFIGURATION_MISSING", nodeRuntime };
  }
  const ping = await queryDatabase<RowDataPacket[]>("SELECT 1 AS database_connected");
  if (!ping || Number(ping[0]?.["database_connected"]) !== 1) {
    return { status: "DATABASE_CONNECTION_FAILED", nodeRuntime };
  }
  const telling = await queryDatabase<RowDataPacket[]>("SELECT COUNT(*) AS aantal FROM schema_migraties");
  const aantal = Number(telling?.[0]?.["aantal"]);
  return {
    status: "DATABASE_CONNECTED",
    nodeRuntime,
    ...(Number.isInteger(aantal) ? { migraties: aantal } : {}),
  };
}
