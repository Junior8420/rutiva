import { Router } from "express";
import { z } from "zod";
import { favoritesRepository } from "../repositories/favorites.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";

const router = Router();

const createFavoriteSchema = z.object({
  type: z.enum(["destino", "ruta", "negocio", "album"]),
  title: z.string().min(1),
  detail: z.string().min(1),
  location: z.string().min(1),
  image: z.string().min(1),
  alt: z.string().min(1),
  meta: z.string().min(1),
  rating: z.number().min(0).max(5).optional(),
  reviews: z.number().int().min(0).optional(),
  addedAt: z.number().int().optional(),
  href: z.string().min(1),
});

const idParamsSchema = z.object({
  id: z.string().min(1),
});

function getUserId(req: { headers: Record<string, unknown> }): string {
  const header = req.headers["x-user-id"];
  return typeof header === "string" && header.length > 0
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
      addedAt: favorite.addedAt ?? Date.now(),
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
