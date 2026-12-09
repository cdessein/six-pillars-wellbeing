// One-time, read-only MySQL connectivity check. Run only from the Hostinger terminal:
//   npm install --no-save mysql2 && node scripts/db-check.mjs
// Prints one status word; never prints credentials or connection details.
const keys = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD"];
if (keys.some((k) => !process.env[k])) {
  console.log("DATABASE_CONFIGURATION_MISSING");
  process.exit(1);
}
try {
  const mysql = await import("mysql2/promise");
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectTimeout: 10000,
  });
  const [rows] = await conn.query("SELECT 1 AS database_connected");
  await conn.end();
  console.log(rows?.[0]?.database_connected === 1 ? "DATABASE_CONNECTED" : "DATABASE_CONNECTION_FAILED");
} catch {
  console.log("DATABASE_CONNECTION_FAILED");
  process.exit(1);
}
