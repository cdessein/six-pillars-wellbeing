import { createPool, type Pool, type RowDataPacket } from "mysql2/promise";

let pool: Pool | undefined;

type DatabaseParameter = string | number | bigint | boolean | Date | null;

function getDatabasePool(): Pool | null {
  if (pool) return pool;

  // Read configuration lazily: the deployed Node.js process supplies these values.
  const host = process.env["DB_HOST"]?.trim();
  const portValue = process.env["DB_PORT"]?.trim();
  const database = process.env["DB_NAME"]?.trim();
  const user = process.env["DB_USER"]?.trim();
  const password = process.env["DB_PASSWORD"];

  if (!host || !portValue || !database || !user || !password) return null;

  const port = Number(portValue);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) return null;

  pool = createPool({
    host,
    port,
    database,
    user,
    password,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
    enableKeepAlive: true,
    connectTimeout: 5_000,
    charset: "utf8mb4",
    timezone: "Z",
    dateStrings: true,
    multipleStatements: false,
  });

  return pool;
}

/**
 * Returns null when the database is not configured or unavailable.
 * Callers can hide the public messages section without affecting the rest of the page.
 */
export async function queryDatabase<T extends RowDataPacket[]>(
  statement: string,
  parameters: DatabaseParameter[] = [],
): Promise<T | null> {
  try {
    const database = getDatabasePool();
    if (!database) return null;

    const [rows] = await database.execute<T>(statement, parameters);
    return rows;
  } catch {
    // Do not log credentials, connection details or message contents.
    console.error("Berichtendatabase: ophalen mislukt.");
    return null;
  }
}
