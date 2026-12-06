import express from "express";
import cors from "cors";
import destinationsRouter from "./routes/destinations.js";
import businessesRouter from "./routes/businesses.js";
import contentRouter from "./routes/content.js";

export const app = express();

const allowedOrigin = process.env.CORS_ORIGIN;

app.use(cors(allowedOrigin ? { origin: allowedOrigin } : undefined));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "rutiva-backend",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/destinations", destinationsRouter);
app.use("/api/businesses", businessesRouter);
app.use("/api/content", contentRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});