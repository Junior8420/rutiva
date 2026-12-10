import { Pool } from "pg";
import "dotenv/config";

let pool: Pool | null = null;

export function getPool(): Pool {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL no está configurada");
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      // Topes explícitos: sin esto, una consulta colgada bloquea al pool para siempre.
      max: 10,
      connectionTimeoutMillis: 10_000,
      statement_timeout: 10_000,
    });
  }

  return pool;
}

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL) && process.env.NODE_ENV !== "test";
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
