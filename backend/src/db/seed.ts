import { Pool } from "pg";
import {
  BUSINESSES,
  DESTINATION_DETAIL,
  DESTINOS,
  POSTS,
  ALBUMS,
  STICKERS,
} from "../data/rutivaData.js";
import { FAVORITES } from "../data/favorites.js";
import "dotenv/config";

function toNull<T>(value: T | undefined): T | null {
  return value === undefined ? null : value;
}

async function upsertDestinations(pool: Pool) {
  for (const item of DESTINOS) {
    await pool.query(
      `insert into destinations
        (slug, name, category, subtitle, location, image, alt, rating, reviews, duration, price, description, tags, featured)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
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
         featured = excluded.featured`,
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
        (slug, name, type, category, image, alt, rating, reviews, price, address, hours, description, tags, services)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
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
         services = excluded.services`,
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

async function upsertFavorites(pool: Pool) {
  for (const item of FAVORITES) {
    await pool.query(
      `insert into favorites
        (user_id, type, title, detail, location, image, alt, meta, rating, reviews, added_at, href)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       on conflict (user_id, type, title) do update set
         type = excluded.type,
         detail = excluded.detail,
         location = excluded.location,
         image = excluded.image,
         alt = excluded.alt,
         meta = excluded.meta,
         rating = excluded.rating,
         reviews = excluded.reviews,
         added_at = excluded.added_at,
         href = excluded.href`,
      [
        "invitado",
        item.type,
        item.title,
        item.detail,
        item.location,
        item.image,
        item.alt,
        item.meta,
        toNull(item.rating),
        toNull(item.reviews),
        item.addedAt,
        item.href,
      ]
    );
  }
}

async function main() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await upsertDestinations(pool);
    await upsertDestinationDetails(pool);
    await upsertBusinesses(pool);
    await upsertPosts(pool);
    await upsertAlbums(pool);
    await upsertStickers(pool);
    await upsertFavorites(pool);
    console.log("Datos de prueba insertados.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
