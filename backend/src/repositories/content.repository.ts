import {
  ALBUMS,
  POSTS,
  STICKERS,
  type Album,
  type Post,
  type Sticker,
} from "../data/rutivaData.js";

export const contentRepository = {
  async listPosts(): Promise<Post[]> {
    return POSTS;
  },

  async listAlbums(): Promise<Album[]> {
    return ALBUMS;
  },

  async listStickers(): Promise<Sticker[]> {
    return STICKERS;
  },
};
