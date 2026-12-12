"use client";

import { createClient } from "@/lib/supabase/client";

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.85;

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_TYPES.has(file.type)) {
    return "Formato no permitido. Usa JPG, PNG, WEBP o GIF.";
  }
  if (file.size > 5 * 1024 * 1024) {
    return "La imagen pesa más de 5 MB. Elige una más ligera.";
  }
  return null;
}

/**
 * Redimensiona la imagen en el navegador (máx. 1600px, JPEG 85%) para que
 * la subida sea rápida y no ocupe espacio de más en Storage.
 */
async function resizeToBlob(file: File): Promise<Blob> {
  if (file.type === "image/gif") {
    return file; // animado: subir tal cual
  }
  const bitmap = await createImageBitmap(file);
  if (bitmap.width <= MAX_DIMENSION && bitmap.height <= MAX_DIMENSION) {
    return file;
  }
  const scale = Math.min(MAX_DIMENSION / bitmap.width, MAX_DIMENSION / bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("No se pudo procesar la imagen"))),
      "image/jpeg",
      JPEG_QUALITY,
    );
  });
}

/**
 * Sube una imagen al bucket "user-photos" de Supabase Storage, dentro de la
 * carpeta del propio usuario (RLS: solo auth.uid()), y devuelve su URL
 * pública https para guardarla en la BD.
 */
export async function uploadUserImage(
  file: File,
  userId: string,
  folder: string,
  baseName: string,
): Promise<string> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const blob = await resizeToBlob(file);
  const supabase = createClient();
  const path = `${userId}/${folder}/${baseName}`;

  const { error } = await supabase.storage
    .from("user-photos")
    .upload(path, blob, {
      contentType: blob.type || file.type,
      upsert: true,
    });
  if (error) {
    throw new Error("No se pudo subir la imagen. Intenta de nuevo.");
  }

  const { data } = supabase.storage.from("user-photos").getPublicUrl(path);
  return data.publicUrl;
}
