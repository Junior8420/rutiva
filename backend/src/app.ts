import express, { type Express, type RequestHandler } from "express";
import cors from "cors";
import helmetImport from "helmet";
import rateLimitImport from "express-rate-limit";

// @vercel/node chequea tipos con resolución CJS sin esModuleInterop: los tipos
// de helmet y express-rate-limit quedan como namespace no llamable (TS2349)
// aunque tsc con NodeNext los resuelve bien. Normalizamos a RequestHandler
// para que ambos resolutores compilen el mismo código.
const helmet = helmetImport as unknown as () => RequestHandler;
const rateLimit = rateLimitImport as unknown as (options: {
  windowMs: number;
  limit: number;
  standardHeaders: boolean;
  legacyHeaders: boolean;
}) => RequestHandler;
import destinationsRouter from "./routes/destinations.js";
import { createDestinationReviewsRouter } from "./routes/destination-reviews.js";
import businessesRouter from "./routes/businesses.js";
import { createContentRouter } from "./routes/content.js";
import routesRouter from "./routes/routes.js";
import businessLeadsRouter from "./routes/business-leads.js";
import { createFavoritesRouter } from "./routes/favorites.js";
import { createUserAlbumRouter } from "./routes/album-photos.js";
import { ApiError } from "./lib/errors.js";
import { hasDatabase } from "./lib/db.js";
import {
  createAuthMiddleware,
  verifySupabaseToken,
  type VerifyToken,
} from "./lib/auth.js";

export interface CreateAppOptions {
  /**
   * Verificador de JWT. Por defecto valida contra el JWKS público de Supabase
   * (src/lib/auth.ts). Los tests inyectan un stub para no usar la red.
   */
  verifyToken?: VerifyToken;
}

export function createApp(options: CreateAppOptions = {}): Express {
  const { verifyToken } = options;
  const auth = createAuthMiddleware(verifyToken ?? verifySupabaseToken);
  const app = express();

  // Detrás de un proxy/edge (Vercel): sin esto express-rate-limit ve la IP del
  // proxy y rate-limitaría a todos los clientes por igual. Va antes del limit.
  app.set("trust proxy", 1);

  // CORS_ORIGIN es la allowlist exacta de orígenes del frontend (p. ej.
  // https://app.rutiva.example). No es un patrón ni "*": en producción el
  // servidor falla al arrancar si falta, para no abrir el API a cualquier origen.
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

app.use("/api/destinations", createDestinationReviewsRouter({ requireAuth: auth.requireAuth }));
app.use("/api/destinations", destinationsRouter);
app.use("/api/businesses", businessesRouter);
app.use("/api/content", createContentRouter(auth.requireAuth));
app.use("/api/routes", routesRouter);
app.use("/api/business-leads", businessLeadsRouter);
app.use("/api/favorites", createFavoritesRouter({ requireAuth: auth.requireAuth }));
app.use("/api/album/photos", createUserAlbumRouter({ requireAuth: auth.requireAuth }));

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

  return app;
}

// App por defecto con el verificador real (JWKS de Supabase), para index.ts.
export const app = createApp();
