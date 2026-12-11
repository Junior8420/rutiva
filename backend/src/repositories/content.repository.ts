import { randomUUID } from "node:crypto";
import {
  ALBUMS,
  POSTS,
  STICKERS,
  type Album,
  type Post,
  type Sticker,
} from "../data/rutivaData.js";
import { ApiError } from "../lib/errors.js";
import { getPool, hasDatabase } from "../lib/db.js";

type CreatePostInput = {
  text: string;
  location?: string;
  tags?: string[];
  authorName?: string;
  authorHandle?: string;
};

type PostRow = {
  id: string;
  user_id: string | null;
  author: string;
  handle: string;
  avatar_tone: number;
  image: string | null;
  image_alt: string | null;
  body: string;
  location: string | null;
  time: string;
  likes: number;
  comments: number;
  shares: number;
  tags: string[] | null;
  kind: string;
  pinned: boolean | null;
};

type AlbumRow = {
  id: string;
  title: string;
  trip: string;
  date: string;
  cover: string;
  photos: string[] | null;
};

type StickerRow = {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  category: string;
};

function mapPost(row: PostRow): Post {
  return {
    id: row.id,
    userId: row.user_id ?? undefined,
    author: row.author,
    handle: row.handle,
    avatarTone: row.avatar_tone,
    image: row.image ?? undefined,
    imageAlt: row.image_alt ?? undefined,
    text: row.body,
    location: row.location ?? undefined,
    time: row.time,
    likes: row.likes,
    comments: row.comments,
    shares: row.shares,
    tags: row.tags ?? [],
    kind: row.kind as Post["kind"],
    pinned: row.pinned ?? false,
  };
}

function mapAlbum(row: AlbumRow): Album {
  return {
    id: row.id,
    title: row.title,
    trip: row.trip,
    date: row.date,
    cover: row.cover,
    photos: row.photos ?? [],
  };
}

function mapSticker(row: StickerRow): Sticker {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    icon: row.icon,
    unlocked: row.unlocked,
    category: row.category,
  };
}

// Publicaciones nuevas en memoria cuando no hay BD (solo desarrollo/tests).
const memoryPosts: Post[] = [];

export const contentRepository = {
  async listPosts(): Promise<Post[]> {
    if (!hasDatabase()) {
      return [...POSTS, ...memoryPosts];
    }

    const pool = getPool();
    const result = await pool.query<PostRow>(
      "select * from content_posts order by pinned desc, created_at desc"
    );

    return result.rows.map(mapPost);
  },

  async listAlbums(): Promise<Album[]> {
    if (!hasDatabase()) {
      return ALBUMS;
    }

    const pool = getPool();
    const result = await pool.query<AlbumRow>(
      "select * from content_albums order by created_at asc"
    );

    return result.rows.map(mapAlbum);
  },

  async listStickers(): Promise<Sticker[]> {
    if (!hasDatabase()) {
      return STICKERS;
    }

    const pool = getPool();
    const result = await pool.query<StickerRow>(
      "select * from content_stickers order by created_at asc"
    );

    return result.rows.map(mapSticker);
  },

  async createPost(userId: string, input: CreatePostInput): Promise<Post> {
    const handleRaw = (
      input.authorHandle ?? "viajero"
    )
      .replace(/^@/, "")
      .replace(/[^a-zA-Z0-9_]/g, "")
      .slice(0, 30);
    const handle = `@${handleRaw || "viajero"}`;
    const author = input.authorName?.trim().slice(0, 80) || "Viajero";

    const base: Post = {
      id: randomUUID(),
      userId,
      author,
      handle,
      avatarTone: 0,
      text: input.text,
      location: input.location,
      time: "Ahora",
      likes: 0,
      comments: 0,
      shares: 0,
      tags: input.tags ?? [],
      kind: "comunidad",
      pinned: false,
    };

    if (!hasDatabase()) {
      if (process.env.NODE_ENV === "production") {
        throw new ApiError(
          503,
          "STORAGE_UNAVAILABLE",
          "Base de datos no disponible; publicación deshabilitada"
        );
      }
      memoryPosts.push(base);
      return base;
    }

    const pool = getPool();
    const result = await pool.query<PostRow>(
      `insert into content_posts
        (id, user_id, author, handle, avatar_tone, image, image_alt, body, location, time, likes, comments, shares, tags, kind, pinned)
       values ($1, $2, $3, $4, 0, null, null, $5, $6, 'Ahora', 0, 0, 0, $7, 'comunidad', false)
       returning *`,
      [
        base.id,
        userId,
        author,
        handle,
        input.text,
        input.location ?? null,
        input.tags ?? [],
      ]
    );

    return mapPost(result.rows[0]);
  },
};
