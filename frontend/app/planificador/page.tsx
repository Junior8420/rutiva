import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { RouteExplorer } from "@/components/modules/RouteExplorer";
import { createClient } from "@/lib/supabase/server";
import {
  ApiRequestError,
  getBusinesses,
  getDestinations,
  getFavorites,
  getRoutesWithDetails,
} from "@/lib/api";
import type { Favorite } from "@/lib/rutivaData";

type RouteWithDetail = Awaited<ReturnType<typeof getRoutesWithDetails>>[number];

function routeSlugFromHref(href: string): string {
  try {
    return new URL(href, "http://localhost").searchParams.get("destino") ?? "";
  } catch {
    return "";
  }
}

export const instant = false;

export default async function PlanificadorPage() {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  let favorites: Favorite[] = [];
  let favoritesUnauthorized = false;
  if (session?.access_token) {
    try {
      favorites = await getFavorites(session.access_token);
    } catch (error) {
      favoritesUnauthorized =
        error instanceof ApiRequestError && error.status === 401;
    }
  }

  // Rutas y paradas salen del backend (Supabase). En desarrollo, si el
  // backend no responde, el cliente de API usa el seed local.
  const routesWithDetails: RouteWithDetail[] = await getRoutesWithDetails();
  const routes = routesWithDetails.map((entry) => entry.route);
  const routeDetails = Object.fromEntries(
    routesWithDetails.map((entry) => [entry.route.slug, entry.detail])
  );

  // Coordenadas reales por nombre (normalizado) para marcar la ruta en el mapa.
  const [destinations, businesses] = await Promise.all([
    getDestinations(),
    getBusinesses(),
  ]);
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "");
  const coordsByName: Record<string, { lat: number; lng: number }> = {};
  for (const item of [...destinations, ...businesses]) {
    if (item.lat != null && item.lng != null) {
      coordsByName[normalize(item.name)] = { lat: item.lat as number, lng: item.lng as number };
    }
  }

  const showAuthPrompt = !session?.access_token || favoritesUnauthorized;
  const favoriteBySlug = Object.fromEntries(
    favorites
      .map((favorite) => [routeSlugFromHref(favorite.href), favorite] as const)
      .filter(([slug]) => slug.length > 0)
  );

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Planificador"
        title="Arma tu recorrido por Piura"
        description="Filtra por transporte, tiempo y presupuesto, revisa las paradas de cada ruta y guarda lo que quieres hacer. Tu lista personalizada queda en tus favoritos."
        actions={
          <>
            <Button href="/rutas" icon={<Icon name="route" className="h-4 w-4" />}>
              Ver rutas completas
            </Button>
            <Button
              href="/explorar"
              variant="outline"
              icon={<Icon name="compass" className="h-4 w-4" />}
            >
              Explorar destinos
            </Button>
          </>
        }
      />

      {showAuthPrompt ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-vivid/40 bg-amber-gold/15 p-4 text-sm text-forest-deep sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">
            {favoritesUnauthorized
              ? "Tu sesión ha expirado. Inicia sesión para guardar rutas y verlas en tu perfil."
              : "Inicia sesión para guardar rutas en favoritos y verlas en tu perfil. Sin sesión puedes seguir usando el planificador."}
          </p>
          <Link href="/auth?next=/planificador">
            <Button size="sm">Iniciar sesión</Button>
          </Link>
        </div>
      ) : null}

      <RouteExplorer
        routes={routes}
        routeDetails={routeDetails}
        favoriteBySlug={favoriteBySlug}
        accessToken={
          session?.access_token && !favoritesUnauthorized
            ? session.access_token
            : undefined
        }
        coordsByName={coordsByName}
        apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
      />

      <div className="rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-label-lg text-on-surface">Antes de salir</p>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Los tiempos y costos son estimaciones de la ruta. Confirma
              horarios, estado de la carretera y precios con el operador o
              locales locales. Puedes guardar varias rutas y compararlas desde
              tus favoritos.
            </p>
          </div>
          <Button
            href="/onboarding"
            variant="ghost"
            icon={<Icon name="arrow-right" className="h-4 w-4" />}
          >
            Personalizar intereses
          </Button>
        </div>
      </div>
    </div>
  );
}