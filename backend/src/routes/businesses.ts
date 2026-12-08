import { Router } from "express";
import { z } from "zod";
import { businessesRepository } from "../repositories/businesses.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";

const router = Router();

const slugParamsSchema = z.object({
  slug: z.string().min(1),
});

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    res.json(await businessesRepository.list());
  })
);

router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = parseWith(slugParamsSchema, req.params);
    const business = await businessesRepository.getBySlug(slug);

    if (!business) {
      throw notFoundError("Negocio no encontrado");
    }

    res.json(business);
  })
);

export default router;
