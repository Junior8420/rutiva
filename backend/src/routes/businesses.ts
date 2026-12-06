import { Router } from "express";
import { BUSINESSES } from "../data/rutivaData.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json(BUSINESSES);
});

router.get("/:slug", (req, res) => {
  const business = BUSINESSES.find((item) => item.slug === req.params.slug);
  if (!business) {
    res.status(404).json({ error: "Negocio no encontrado" });
    return;
  }

  res.json(business);
});

export default router;