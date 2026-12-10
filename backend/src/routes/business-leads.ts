import { Router } from "express";
import { z } from "zod";
import { businessLeadsRepository } from "../repositories/business-leads.repository.js";
import { asyncHandler } from "../lib/asyncHandler.js";
import { parseWith } from "../lib/validate.js";

const router = Router();

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : null));

const businessLeadSchema = z.object({
  business_name: z
    .string()
    .trim()
    .min(2, "Indica el nombre del negocio")
    .max(120, "El nombre es demasiado largo (máximo 120 caracteres)"),
  category: z
    .string()
    .trim()
    .min(1, "Selecciona una categoría")
    .max(80, "La categoría es demasiado larga (máximo 80 caracteres)"),
  contact_email: z
    .email("Ingresa un correo electrónico válido")
    .max(254, "El correo es demasiado largo"),
  whatsapp: optionalText(30),
  description: optionalText(2000),
});

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const input = parseWith(businessLeadSchema, req.body);
    const lead = await businessLeadsRepository.create(input);
    res.status(201).json(lead);
  })
);

export default router;