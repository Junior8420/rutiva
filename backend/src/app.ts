import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import destinationsRouter from "./routes/destinations.js";
import businessesRouter from "./routes/businesses.js";
import contentRouter from "./routes/content.js";
import routesRouter from "./routes/routes.js";
import favoritesRouter from "./routes/favorites.js";
import { ApiError } from "./lib/errors.js";
import { hasDatabase } from "./lib/db.js";

export const app = express();

const allowedOrigin = process.env.CORS_ORIGIN;

// Fail-fast en producción: sin allowlist de CORS ni base de datos explícita,
// el API no arranca (evita CORS abierto y modo mock silencioso en despliegues).
if (process.env.NODE_ENV === "production") {
  if (!allowedOrigin) {
    throw new Error(
      "CORS_ORIGIN es obligatorio en producción (allowlist de orígenes)"
    );
  }
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL es obligatorio en producción (no se admite modo memoria)"
    );
  }
}

app.use(helmet());
app.use(cors(allowedOrigin ? { origin: allowedOrigin } : undefined));
app.use(express.json());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 600,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "rutiva-backend",
    storage: hasDatabase() ? "supabase" : "in-memory",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/destinations", destinationsRouter);
app.use("/api/businesses", businessesRouter);
app.use("/api/content", contentRouter);
app.use("/api/routes", routesRouter);
app.use("/api/favorites", favoritesRouter);

app.use((_req, _res, next) => {
  next(new ApiError(404, "NOT_FOUND", "Ruta no encontrada"));
});

app.use(
  (
    error: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    if (error instanceof ApiError) {
      res.status(error.status).json({
        error: {
          code: error.code,
          message: error.message,
          ...(error.details ? { details: error.details } : {}),
        },
      });
      return;
    }

    // Body-parser: JSON malformado → 400; cuerpo demasiado grande → 413.
    if (
      typeof error === "object" &&
      error !== null &&
      "type" in error &&
      typeof (error as { type?: string }).type === "string"
    ) {
      const type = (error as { type: string }).type;
      if (type === "entity.parse.failed") {
        res.status(400).json({
          error: { code: "BAD_REQUEST", message: "JSON inválido" },
        });
        return;
      }
      if (type === "entity.too.large") {
        res.status(413).json({
          error: { code: "PAYLOAD_TOO_LARGE", message: "Cuerpo demasiado grande" },
        });
        return;
      }
    }

    // Códigos de PostgreSQL → respuestas HTTP con sentido.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      typeof (error as { code?: string }).code === "string"
    ) {
      const pgCode = (error as { code: string }).code;
      const pgMappings: Record<string, { status: number; code: string; message: string }> = {
        "23505": { status: 409, code: "CONFLICT", message: "El recurso ya existe" },
        "23503": { status: 409, code: "CONFLICT", message: "Referencia inválida" },
        "23514": { status: 400, code: "VALIDATION", message: "Datos fuera de rango" },
        "22003": { status: 400, code: "VALIDATION", message: "Valor numérico fuera de rango" },
        "22001": { status: 400, code: "VALIDATION", message: "Valor demasiado largo" },
        "22P02": { status: 400, code: "VALIDATION", message: "Formato inválido" },
      };
      const mapped = pgMappings[pgCode];
      if (mapped) {
        res.status(mapped.status).json({
          error: { code: mapped.code, message: mapped.message },
        });
        return;
      }
    }

    console.error(error);
    res.status(500).json({
      error: {
        code: "INTERNAL",
        message: "Error interno",
      },
    });
  }
);
