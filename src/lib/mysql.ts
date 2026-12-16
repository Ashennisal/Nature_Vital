import mysql from "mysql2/promise";

let pool: mysql.Pool | null = null;

export function getMySQLPool() {
  if (!pool && process.env.DATABASE_URL) {
    try {
      pool = mysql.createPool(process.env.DATABASE_URL);
    } catch (err) {
      console.warn("MySQL pool initialization warning (falling back to store):", err);
    }
  }
  return pool;
}

export async function testMySQLConnection(): Promise<boolean> {
  try {
    const p = getMySQLPool();
    if (!p) return false;
    const [rows] = await p.query("SELECT 1 as connected");
    return Boolean(rows);
  } catch {
    return false;
  }
}
