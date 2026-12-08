import { Router } from "express";
import { contentRepository } from "../repositories/content.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";

const router = Router();

router.get(
  "/posts",
  asyncHandler(async (_req, res) => {
    res.json(await contentRepository.listPosts());
  })
);

router.get(
  "/albums",
  asyncHandler(async (_req, res) => {
    res.json(await contentRepository.listAlbums());
  })
);

router.get(
  "/stickers",
  asyncHandler(async (_req, res) => {
    res.json(await contentRepository.listStickers());
  })
);

export default router;
