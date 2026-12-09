import {
  ALBUMS,
  POSTS,
  STICKERS,
  type Album,
  type Post,
  type Sticker,
} from "../data/rutivaData.js";
import { getPool, hasDatabase } from "../lib/db.js";

type PostRow = {
  id: string;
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

export const contentRepository = {
  async listPosts(): Promise<Post[]> {
    if (!hasDatabase()) {
      return POSTS;
    }

    const pool = getPool();
    const result = await pool.query<PostRow>(
      "select * from content_posts order by pinned desc, created_at asc"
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
};
