import { Router, type RequestHandler } from "express";
import { z } from "zod";
import { favoritesRepository } from "../repositories/favorites.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { authRequired } from "../lib/auth.js";
import { notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";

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

/**
 * Router de favoritos. Todas las rutas exigen autenticación: el usuario
 * siempre es `req.userId`, proveniente del JWT verificado, nunca de una
 * cabecera enviada por el cliente (se eliminó `x-user-id`).
 *
 * `requireAuth` se inyecta desde app.ts: en producción usa el JWKS real de
 * Supabase y en los tests un stub, sin llamar a la red.
 */
export function createFavoritesRouter({
  requireAuth = authRequired,
}: { requireAuth?: RequestHandler } = {}): Router {
  const router = Router();

  router.get(
    "/",
    requireAuth,
    asyncHandler(async (req, res) => {
      res.json(await favoritesRepository.list(req.userId as string));
    })
  );

  router.post(
    "/",
    requireAuth,
    asyncHandler(async (req, res) => {
      const favorite = parseWith(createFavoriteSchema, req.body);
      const created = await favoritesRepository.create(req.userId as string, {
        ...favorite,
        // Server-authoritative: el cliente no define el orden temporal.
        addedAt: Date.now(),
      });

      res.status(201).json(created);
    })
  );

  router.delete(
    "/:id",
    requireAuth,
    asyncHandler(async (req, res) => {
      const { id } = parseWith(idParamsSchema, req.params);
      const removed = await favoritesRepository.remove(req.userId as string, id);

      if (!removed) {
        throw notFoundError("Favorito no encontrado");
      }

      res.status(204).send();
    })
  );

  return router;
}

export default createFavoritesRouter();