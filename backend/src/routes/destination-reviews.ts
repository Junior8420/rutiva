import { Router, type RequestHandler } from "express";
import { z } from "zod";
import { asyncHandler } from "../lib/asyncHandler.js";
import { authRequired } from "../lib/auth.js";
import { notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";
import { getPool, hasDatabase } from "../lib/db.js";

const createReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  // Texto de la reseña: minimo con sustancia para que aporte.
  body: z.string().min(5).max(1000),
});

type ReviewRow = {
  id: string;
  user_id: string;
  destination_slug: string;
  author_name: string;
  rating: number;
  body: string;
  created_at: Date | string;
};

function serializeReview(row: ReviewRow) {
  return {
    id: row.id,
    destinationSlug: row.destination_slug,
    authorName: row.author_name,
    rating: row.rating,
    body: row.body,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  };
}

/**
 * Reserva en memoria cuando no hay DATABASE_URL (tests / preview). Mismo
 * contrato que la BD: una reseña por usuario y destino.
 */
const memoryReviews = new Map<string, ReviewRow>();
let memoryId = 0;

function memoryList(slug: string): ReviewRow[] {
  return [...memoryReviews.values()]
    .filter((row) => row.destination_slug === slug)
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
}

/** Nombre para mostrar del autor: user_metadata.nombre o el correo. */
function authorNameFrom(user: unknown): string {
  const data = (user ?? {}) as {
    user_metadata?: Record<string, unknown>;
    email?: unknown;
  };
  const meta = (data.user_metadata ?? {}) as Record<string, unknown>;
  if (typeof meta.nombre === "string" && meta.nombre.trim().length > 0) {
    return meta.nombre.trim().slice(0, 60);
  }
  if (typeof data.email === "string" && data.email.length > 0) {
    return data.email.split("@")[0] ?? "Viajero";
  }
  return "Viajero";
}

/**
 * Reseñas reales de destinos escritas por usuarios autenticados.
 * GET público (cualquier visitante las lee); POST con JWT, una reseña
 * por usuario y destino (actualiza la propia si vuelve a escribir).
 */
export function createDestinationReviewsRouter({
  requireAuth = authRequired,
}: { requireAuth?: RequestHandler } = {}): Router {
  const router = Router();

  router.get(
    "/:slug/reviews",
    asyncHandler(async (req, res) => {
      const { slug } = parseWith(
        z.object({ slug: z.string().min(1).max(120) }),
        req.params,
      );
      if (!hasDatabase()) {
        res.json(memoryList(slug).map(serializeReview));
        return;
      }
      const pool = getPool();
      const result = await pool.query<ReviewRow>(
        `select id, user_id, destination_slug, author_name, rating, body, created_at
           from destination_reviews
          where destination_slug = $1
          order by created_at desc
          limit 100`,
        [slug],
      );
      res.json(result.rows.map(serializeReview));
    }),
  );

  router.post(
    "/:slug/reviews",
    requireAuth,
    asyncHandler(async (req, res) => {
      const { slug } = parseWith(
        z.object({ slug: z.string().min(1).max(120) }),
        req.params,
      );
      const { rating, body } = parseWith(createReviewSchema, req.body);

      if (!hasDatabase()) {
        // Sin BD (tests/preview): un catalogo minimo en memoria decide 404.
        const knownSlugs = [
          "plaza-armas-piura", "catedral-piura", "catacaos", "narihuala",
          "chulucanas", "mancora", "vichayito", "los-organos", "colan",
          "cabo-blanco", "punta-veleros", "el-nuro", "ayabaca", "sechura",
        ];
        if (!knownSlugs.includes(slug)) {
          throw notFoundError("Destino no encontrado");
        }
        memoryId += 1;
        const row: ReviewRow = {
          id: `mem-${memoryId}`,
          user_id: req.userId ?? "anon",
          destination_slug: slug,
          author_name: authorNameFrom(req.user),
          rating,
          body,
          created_at: new Date().toISOString(),
        };
        const key = `${row.user_id}:${slug}`;
        memoryReviews.set(key, row);
        res.status(201).json(serializeReview(row));
        return;
      }

      const pool = getPool();

      // El destino debe existir (la FK lo garantiza; validamos para dar 404 claro).
      const destination = await pool.query(
        "select 1 from destinations where slug = $1 limit 1",
        [slug],
      );
      if (destination.rowCount === 0) {
        throw notFoundError("Destino no encontrado");
      }

      const result = await pool.query<ReviewRow>(
        `insert into destination_reviews (user_id, destination_slug, author_name, rating, body)
         values ($1, $2, $3, $4, $5)
         on conflict (user_id, destination_slug) do update set
           rating = excluded.rating,
           body = excluded.body,
           author_name = excluded.author_name,
           created_at = now()
         returning id, user_id, destination_slug, author_name, rating, body, created_at`,
        [req.userId, slug, authorNameFrom(req.user), rating, body],
      );
      res.status(201).json(serializeReview(result.rows[0]));
    }),
  );

  return router;
}

export default createDestinationReviewsRouter();
