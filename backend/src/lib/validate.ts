import type { ZodType } from "zod";
import { ApiError, type ApiErrorDetail } from "./errors.js";

export function parseWith<T>(schema: ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const details: ApiErrorDetail[] = result.error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }));
    throw new ApiError(400, "VALIDATION", "Parámetros inválidos", details);
  }
  return result.data;
}
