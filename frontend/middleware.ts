import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server.js";

/**
 * Refresh estándar de sesión con @supabase/ssr en cada request:
 * 1. crea el cliente leyendo las cookies de la request
 * 2. llama a getUser() para que supabase-js renueve el access token si hace falta
 * 3. reescribe las cookies de sesión en la respuesta
 *
 * La lógica vive INLINE (sin importar "@/lib/..."): el builder de Vercel emite
 * middleware.js como ESM sin empaquetar y el runtime Node no resuelve el alias
 * de tsconfig (ERR_MODULE_NOT_FOUND '@/lib'). Los únicos imports son paquetes
 * de node_modules, que sí resuelve. Mantener así al tocar este archivo.
 */
export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  await supabase.auth.getUser();

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
