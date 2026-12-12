import { Router, type RequestHandler } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler.js";
import { authRequired } from "../lib/auth.js";
import { ApiError, notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";
import { getPool, hasDatabase } from "../lib/db.js";

const createPhotoSchema = z.object({
  // URL https del usuario: la foto vive donde el usuario la suba (o un host
  // externo); el backend solo valida forma para evitar javascript:/data:.
  url: z
    .string()
    .min(1)
    .max(500)
    .refine((value) => /^https:\/\//i.test(value), {
      message: "La URL de la foto debe empezar por https://",
    }),
  caption: z.string().max(200).optional().default(""),
});

type PhotoRow = {
  id: string;
  user_id: string;
  url: string;
  caption: string;
  created_at: string | Date;
};

/**
 * Fotos propias del usuario en "Mi Álbum". Autenticación por JWT
 * (req.userId del token, igual que favoritos). Sin DATABASE_URL responde
 * 503 en producción: no hay modo demo.
 */
export function createUserAlbumRouter({
  requireAuth = authRequired,
}: { requireAuth?: RequestHandler } = {}): Router {
  const router = Router();

  router.get(
    "/",
    requireAuth,
    asyncHandler(async (req, res) => {
      if (!hasDatabase()) {
        throw new ApiError(503, "STORAGE_UNAVAILABLE", "No hay base de datos disponible.");
      }
      const pool = getPool();
      const result = await pool.query<PhotoRow>(
        `select id, user_id, url, caption, created_at
           from user_album_photos
          where user_id = $1
          order by created_at desc`,
        [req.userId],
      );
      res.json(
        result.rows.map((row) => ({
          id: row.id,
          url: row.url,
          caption: row.caption,
          createdAt:
            row.created_at instanceof Date
              ? row.created_at.toISOString()
              : String(row.created_at),
        })),
      );
    }),
  );

  router.post(
    "/",
    requireAuth,
    asyncHandler(async (req, res) => {
      const { url, caption } = parseWith(createPhotoSchema, req.body);
      if (!hasDatabase()) {
        throw new ApiError(503, "STORAGE_UNAVAILABLE", "No hay base de datos disponible.");
      }
      const pool = getPool();
      const result = await pool.query<PhotoRow>(
        `insert into user_album_photos (user_id, url, caption)
         values ($1, $2, $3)
         returning id, user_id, url, caption, created_at`,
        [req.userId, url, caption],
      );
      const row = result.rows[0];
      res.status(201).json({
        id: row.id,
        url: row.url,
        caption: row.caption,
        createdAt:
          row.created_at instanceof Date
            ? row.created_at.toISOString()
            : String(row.created_at),
      });
    }),
  );

  router.delete(
    "/:id",
    requireAuth,
    asyncHandler(async (req, res) => {
      const { id } = parseWith(
        z.object({ id: z.string().min(1).max(100) }),
        req.params,
      );
      if (!hasDatabase()) {
        throw new ApiError(503, "STORAGE_UNAVAILABLE", "No hay base de datos disponible.");
      }
      const pool = getPool();
      const result = await pool.query(
        `delete from user_album_photos
          where id = $1 and user_id = $2`,
        [id, req.userId],
      );
      if (result.rowCount === 0) {
        throw notFoundError("Foto no encontrada");
      }
      res.status(204).send();
    }),
  );

  return router;
}

export default createUserAlbumRouter();
