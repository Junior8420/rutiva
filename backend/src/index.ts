import "dotenv/config";
import { app } from "./app.js";
import { closePool, hasDatabase } from "./lib/db.js";

const port = Number(process.env.PORT ?? 4000);

const server = app.listen(port, () => {
  console.log(
    `Rutiva backend escuchando en http://localhost:${port} (storage: ${
      hasDatabase() ? "supabase" : "in-memory"
    })`
  );
});

// Apagado ordenado: cierra el pool de Postgres antes de salir.
async function shutdown(signal: string): Promise<void> {
  console.log(`${signal} recibido, cerrando...`);
  server.close(async () => {
    try {
      await closePool();
    } finally {
      process.exit(0);
    }
  });
  // Última instancia si una conexión no termina sola.
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
