import { Router } from "express";
import { z } from "zod";
import { routesRepository } from "../repositories/routes.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { notFoundError } from "../lib/errors.js";
import { parseWith } from "../lib/validate.js";

const router = Router();

const slugParamsSchema = z.object({
  slug: z.string().min(1),
});

router.get("/", (_req, res) => {
  res.json(routesRepository.list());
});

router.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    const { slug } = parseWith(slugParamsSchema, req.params);
    const result = routesRepository.getBySlug(slug);

    if (!result) {
      throw notFoundError("Ruta no encontrada");
    }

    res.json(result);
  })
);

export default router;
