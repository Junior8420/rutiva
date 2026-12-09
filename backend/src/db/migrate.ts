import { readFileSync } from "node:fs";
import { Pool } from "pg";
import "dotenv/config";

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    const sql = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");
    await pool.query(sql);
    console.log("Esquema aplicado.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
