import { AuthScreen } from "@/components/modules/AuthScreen";

export const instant = false;

export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ modo?: string; next?: string }>;
}) {
  const { modo } = await searchParams;
  // Los CTAs de portada/topbar abren el formulario en el modo directo:
  // /auth?modo=registro muestra "Crear cuenta" al cargar.
  const initialMode = modo === "registro" ? "register" : "login";
  return <AuthScreen initialMode={initialMode} />;
}
