import { Router } from "express";
import { ALBUMS, POSTS, STICKERS } from "../data/rutivaData.js";

const router = Router();

router.get("/posts", (_req, res) => {
  res.json(POSTS);
});

router.get("/albums", (_req, res) => {
  res.json(ALBUMS);
});

router.get("/stickers", (_req, res) => {
  res.json(STICKERS);
});

export default router;