import { randomUUID } from "node:crypto";
import type { Favorite } from "../data/favorites.js";
import { ApiError } from "../lib/errors.js";
import { getPool, hasDatabase } from "../lib/db.js";

type FavoriteRow = {
  id: string;
  user_id: string;
  type: string;
  title: string;
  detail: string;
  location: string;
  image: string;
  alt: string;
  meta: string;
  rating: string | number | null;
  reviews: number | null;
  added_at: number | string;
  href: string;
};

type StoredFavorite = Favorite & { userId: string };

// Lista en memoria vacía al arrancar: los favoritos son por usuario y no
// se precargan con datos demo. En producción se usa PostgreSQL (DATABASE_URL).
const memoryFavorites = new Map<string, StoredFavorite>();

function key(userId: string, id: string): string {
  return `${userId}:${id}`;
}

function mapFavorite(row: FavoriteRow): Favorite {
  return {
    id: row.id,
    type: row.type as Favorite["type"],
    title: row.title,
    detail: row.detail,
    location: row.location,
    image: row.image,
    alt: row.alt,
    meta: row.meta,
    rating: row.rating === null ? undefined : Number(row.rating),
    reviews: row.reviews ?? undefined,
    addedAt: Number(row.added_at),
    href: row.href,
  };
}

function toStored(favorite: Favorite, userId: string): StoredFavorite {
  return { ...favorite, userId };
}

export const favoritesRepository = {
  async list(userId: string): Promise<Favorite[]> {
    if (!hasDatabase()) {
      return [...memoryFavorites.values()]
        .filter((item) => item.userId === userId)
        .map(({ userId: _userId, ...favorite }) => favorite);
    }

    const pool = getPool();
    const result = await pool.query<FavoriteRow>(
      "select * from favorites where user_id = $1 order by added_at desc",
      [userId]
    );

    return result.rows.map(mapFavorite);
  },

  async create(
    userId: string,
    favorite: Omit<Favorite, "id">
  ): Promise<Favorite> {
    if (!hasDatabase()) {
      if (process.env.NODE_ENV === "production") {
        throw new ApiError(
          503,
          "STORAGE_UNAVAILABLE",
          "Base de datos no disponible; escritura deshabilitada"
        );
      }
      const id = randomUUID();
      const stored = toStored({ ...favorite, id }, userId);
      memoryFavorites.set(key(userId, id), stored);
      return { ...favorite, id };
    }

    const pool = getPool();
    const result = await pool.query<FavoriteRow>(
      `insert into favorites
        (user_id, type, title, detail, location, image, alt, meta, rating, reviews, added_at, href)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       returning *`,
      [
        userId,
        favorite.type,
        favorite.title,
        favorite.detail,
        favorite.location,
        favorite.image,
        favorite.alt,
        favorite.meta,
        favorite.rating ?? null,
        favorite.reviews ?? null,
        favorite.addedAt,
        favorite.href,
      ]
    );

    return mapFavorite(result.rows[0]);
  },

  async remove(userId: string, id: string): Promise<boolean> {
    if (!hasDatabase()) {
      if (process.env.NODE_ENV === "production") {
        throw new ApiError(
          503,
          "STORAGE_UNAVAILABLE",
          "Base de datos no disponible; escritura deshabilitada"
        );
      }
      return memoryFavorites.delete(key(userId, id));
    }

    const pool = getPool();
    const result = await pool.query(
      "delete from favorites where id = $1 and user_id = $2",
      [id, userId]
    );

    return (result.rowCount ?? 0) > 0;
  },
};
