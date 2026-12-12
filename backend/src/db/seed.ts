import { Pool } from "pg";
import {
  BUSINESSES,
  DESTINATION_DETAIL,
  DESTINOS,
  POSTS,
  ALBUMS,
  STICKERS,
} from "../data/rutivaData.js";
import { readFileSync } from "node:fs";
import "dotenv/config";

// Coordenadas reales (geocodificadas con OpenStreetMap) para el mapa.
const COORDINATES: Record<string, { lat: number; lng: number }> = JSON.parse(
  readFileSync(new URL("../data/coordinates.json", import.meta.url), "utf8"),
);

function toNull<T>(value: T | undefined): T | null {
  return value === undefined ? null : value;
}

async function upsertDestinations(pool: Pool) {
  for (const item of DESTINOS) {
    await pool.query(
      `insert into destinations
        (slug, name, category, subtitle, location, image, alt, rating, reviews, duration, price, description, tags, featured, lat, lng)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
       on conflict (slug) do update set
         name = excluded.name,
         category = excluded.category,
         subtitle = excluded.subtitle,
         location = excluded.location,
         image = excluded.image,
         alt = excluded.alt,
         rating = excluded.rating,
         reviews = excluded.reviews,
         duration = excluded.duration,
         price = excluded.price,
         description = excluded.description,
         tags = excluded.tags,
         featured = excluded.featured,
         lat = excluded.lat,
         lng = excluded.lng`,
      [
        item.slug,
        item.name,
        item.category,
        item.subtitle,
        item.location,
        item.image,
        item.alt,
        item.rating,
        item.reviews,
        item.duration,
        item.price,
        item.description,
        item.tags,
        item.featured ?? false,
        COORDINATES[item.slug]?.lat ?? null,
        COORDINATES[item.slug]?.lng ?? null,
      ]
    );
  }
}

async function upsertDestinationDetails(pool: Pool) {
  for (const [slug, detail] of Object.entries(DESTINATION_DETAIL)) {
    await pool.query(
      `insert into destination_details
        (destination_slug, stops, gallery, reviews)
       values ($1, $2, $3, $4)
       on conflict (destination_slug) do update set
         stops = excluded.stops,
         gallery = excluded.gallery,
         reviews = excluded.reviews`,
      [slug, JSON.stringify(detail.stops), detail.gallery, JSON.stringify(detail.reviews)]
    );
  }
}

async function upsertBusinesses(pool: Pool) {
  for (const item of BUSINESSES) {
    await pool.query(
      `insert into businesses
        (slug, name, type, category, image, alt, rating, reviews, price, address, hours, description, tags, services, lat, lng)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
       on conflict (slug) do update set
         name = excluded.name,
         type = excluded.type,
         category = excluded.category,
         image = excluded.image,
         alt = excluded.alt,
         rating = excluded.rating,
         reviews = excluded.reviews,
         price = excluded.price,
         address = excluded.address,
         hours = excluded.hours,
         description = excluded.description,
         tags = excluded.tags,
         services = excluded.services,
         lat = excluded.lat,
         lng = excluded.lng`,
      [
        item.slug,
        item.name,
        item.type,
        item.category,
        item.image,
        item.alt,
        item.rating,
        item.reviews,
        item.price,
        item.address,
        item.hours,
        item.description,
        item.tags,
        item.services,
        COORDINATES[item.slug]?.lat ?? null,
        COORDINATES[item.slug]?.lng ?? null,
      ]
    );
  }
}

async function upsertPosts(pool: Pool) {
  for (const item of POSTS) {
    await pool.query(
      `insert into content_posts
        (id, author, handle, avatar_tone, image, image_alt, body, location, time, likes, comments, shares, tags, kind, pinned)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
       on conflict (id) do update set
         author = excluded.author,
         handle = excluded.handle,
         avatar_tone = excluded.avatar_tone,
         image = excluded.image,
         image_alt = excluded.image_alt,
         body = excluded.body,
         location = excluded.location,
         time = excluded.time,
         likes = excluded.likes,
         comments = excluded.comments,
         shares = excluded.shares,
         tags = excluded.tags,
         kind = excluded.kind,
         pinned = excluded.pinned`,
      [
        item.id,
        item.author,
        item.handle,
        item.avatarTone,
        toNull(item.image),
        toNull(item.imageAlt),
        item.text,
        toNull(item.location),
        item.time,
        item.likes,
        item.comments,
        item.shares,
        item.tags,
        item.kind,
        item.pinned ?? false,
      ]
    );
  }
}

async function upsertAlbums(pool: Pool) {
  for (const item of ALBUMS) {
    await pool.query(
      `insert into content_albums
        (id, title, trip, date, cover, photos)
       values ($1, $2, $3, $4, $5, $6)
       on conflict (id) do update set
         title = excluded.title,
         trip = excluded.trip,
         date = excluded.date,
         cover = excluded.cover,
         photos = excluded.photos`,
      [item.id, item.title, item.trip, item.date, item.cover, item.photos]
    );
  }
}

async function upsertStickers(pool: Pool) {
  for (const item of STICKERS) {
    await pool.query(
      `insert into content_stickers
        (id, name, description, icon, unlocked, category)
       values ($1, $2, $3, $4, $5, $6)
       on conflict (id) do update set
         name = excluded.name,
         description = excluded.description,
         icon = excluded.icon,
         unlocked = excluded.unlocked,
         category = excluded.category`,
      [item.id, item.name, item.description, item.icon, item.unlocked, item.category]
    );
  }
}

async function deleteNotIn(pool: Pool, table: string, column: string, values: string[]) {
  if (values.length === 0) {
    await pool.query(`delete from ${table}`);
    return;
  }
  await pool.query(
    `delete from ${table}
     where ${column} not in (select unnest($1::text[]))`,
    [values]
  );
}

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await pool.query("begin");

    await upsertDestinations(pool);
    await upsertDestinationDetails(pool);
    await upsertBusinesses(pool);
    await upsertPosts(pool);
    await upsertAlbums(pool);
    await upsertStickers(pool);

    // Los favoritos antiguos son datos de demo: se limpian todos.
    await pool.query("delete from favorites");

    // Reemplaza por slug cualquier fila vieja que ya no exista en el dataset.
    await deleteNotIn(pool, "destinations", "slug", DESTINOS.map((item) => item.slug));
    await deleteNotIn(
      pool,
      "destination_details",
      "destination_slug",
      DESTINOS.map((item) => item.slug)
    );
    await deleteNotIn(pool, "businesses", "slug", BUSINESSES.map((item) => item.slug));
    await deleteNotIn(pool, "content_posts", "id", POSTS.map((item) => item.id));
    await deleteNotIn(pool, "content_albums", "id", ALBUMS.map((item) => item.id));
    await deleteNotIn(pool, "content_stickers", "id", STICKERS.map((item) => item.id));

    await pool.query("commit");
    console.log(
      `Seed completado: ${DESTINOS.length} destinos, ${BUSINESSES.length} negocios, ${POSTS.length} posts, ${ALBUMS.length} albums, ${STICKERS.length} stickers.`
    );
  } catch (error) {
    await pool.query("rollback").catch(() => undefined);
    throw error;
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});