import { Router } from "express";
import { z } from "zod";
import { destinationsRepository } from "../repositories/destinations.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";

const router = Router();

const listQuerySchema = z.object({
  categoria: z.string().min(1).optional(),
  q: z.string().min(1).optional(),
});

const slugParamsSchema = z.object({
  slug: z.string().min(1),
});

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { categoria, q } = parseWith(listQuerySchema, req.query);
    const items = await destinationsRepository.list({
      category: categoria,
      query: q,
    });
    res.json(items);
  })
);

router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = parseWith(slugParamsSchema, req.params);
    const result = await destinationsRepository.getBySlug(slug);

    if (!result) {
      throw notFoundError("Destino no encontrado");
    }

    res.json(result);
  })
);

export default router;
