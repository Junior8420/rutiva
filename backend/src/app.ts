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

    console.error(error);
    res.status(500).json({
      error: {
        code: "INTERNAL",
        message: "Error interno",
      },
    });
  }
);
