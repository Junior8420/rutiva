import { Router } from "express";
import { z } from "zod";
import { favoritesRepository } from "../repositories/favorites.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";

const router = Router();

const createFavoriteSchema = z.object({
  type: z.enum(["destino", "ruta", "negocio", "album"]),
  title: z.string().min(1).max(200),
  detail: z.string().min(1).max(500),
  location: z.string().min(1).max(200),
  image: z.string().min(1).max(500),
  alt: z.string().min(1).max(300),
  meta: z.string().min(1).max(200),
  rating: z.number().min(0).max(5).optional(),
  reviews: z.number().int().min(0).optional(),
  // Solo rutas internas de la app: evita javascript:/data:/enlaces externos
  // inyectados desde la lista compartida (XSS almacenado / phishing).
  href: z
    .string()
    .min(1)
    .max(500)
    .refine((value) => value.startsWith("/") && !value.startsWith("//"), {
      message: "href debe ser una ruta interna que empiece por /",
    }),
});

const idParamsSchema = z.object({
  id: z.string().min(1).max(100),
});

function getUserId(req: { headers: Record<string, unknown> }): string {
  const header = req.headers["x-user-id"];
  return typeof header === "string" && header.length > 0 && header.length <= 100
    ? header
    : "anonymous";
}

router.get(
  "/",
  asyncHandler(async (req, res) => {
    res.json(await favoritesRepository.list(getUserId(req)));
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const userId = getUserId(req);
    const favorite = parseWith(createFavoriteSchema, req.body);
    const created = await favoritesRepository.create(userId, {
      ...favorite,
      // Server-authoritative: el cliente no define el orden temporal.
      addedAt: Date.now(),
    });

    res.status(201).json(created);
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const userId = getUserId(req);
    const { id } = parseWith(idParamsSchema, req.params);
    const removed = await favoritesRepository.remove(userId, id);

    if (!removed) {
      throw notFoundError("Favorito no encontrado");
    }

    res.status(204).send();
  })
);

export default router;
