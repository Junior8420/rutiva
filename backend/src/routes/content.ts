import { Router, type RequestHandler } from "express";
import { z } from "zod";
import { contentRepository } from "../repositories/content.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { authRequired } from "../lib/auth.js";
import { parseWith } from "../lib/validate.js";

export function createContentRouter(
  requireAuth: RequestHandler = authRequired
) {
  const router = Router();

const createPostSchema = z.object({
  text: z.string().trim().min(1).max(2000),
  location: z.string().trim().max(200).optional(),
  tags: z
    .array(z.string().trim().min(1).max(30))
    .max(12)
    .optional(),
});

router.get(
  "/posts",
  asyncHandler(async (_req, res) => {
    res.json(await contentRepository.listPosts());
  })
);

router.post(
  "/posts",
  requireAuth,
  asyncHandler(async (req, res) => {
    const input = parseWith(createPostSchema, req.body);
    const metadata = (req.user?.user_metadata ?? {}) as { nombre?: string };
    const email = typeof req.user?.email === "string" ? req.user.email : "";
    const post = await contentRepository.createPost(req.userId as string, {
      text: input.text,
      location: input.location,
      tags: input.tags,
      authorName: metadata.nombre,
      authorHandle: email.split("@")[0],
    });

    res.status(201).json(post);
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

  return router;
}

export default createContentRouter();
