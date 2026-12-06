import { Router } from "express";
import {
  DESTINOS,
  DESTINATION_DETAIL,
  getDestination,
} from "../data/rutivaData.js";

const router = Router();

router.get("/", (req, res) => {
  const { categoria, q } = req.query;
  let items = DESTINOS;

  if (typeof categoria === "string" && categoria.length > 0) {
    items = items.filter((item) => item.category === categoria);
  }

  if (typeof q === "string" && q.trim().length > 0) {
    const needle = q.trim().toLowerCase();
    items = items.filter((item) =>
      [item.name, item.subtitle, item.location, ...item.tags]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }

  res.json(items);
});

router.get("/:slug", (req, res) => {
  const destination = getDestination(req.params.slug);
  if (!destination) {
    res.status(404).json({ error: "Destino no encontrado" });
    return;
  }

  res.json({
    destination,
    detail: DESTINATION_DETAIL[destination.slug] ?? null,
  });
});

export default router;