import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// Convención proxy (Next 16): sustituye a `middleware`, deprecado.
// Renueva la sesión de Supabase en cada request; Vercel la despliega
// correctamente bajo este nombre (el middleware.ts se emitía sin empaquetar
// y el runtime Node no resolvía el alias "@/").
export default async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
