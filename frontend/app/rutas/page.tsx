import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { RouteExplorer } from "@/components/modules/RouteExplorer";
import { getFavorites, getRoutesWithDetails } from "@/lib/api";

export const instant = false;

function routeSlugFromHref(href: string): string {
  try {
    return new URL(href, "http://localhost").searchParams.get("destino") ?? "";
  } catch {
    return "";
  }
}

export default async function RutasPage() {
  const [routesWithDetails, favorites] = await Promise.all([
    getRoutesWithDetails(),
    getFavorites().catch(() => []),
  ]);
  const routes = routesWithDetails.map((item) => item.route);
  const routeDetails = Object.fromEntries(
    routesWithDetails.map((item) => [item.route.slug, item.detail])
  );
  const favoriteBySlug = Object.fromEntries(
    favorites
      .map((favorite) => [routeSlugFromHref(favorite.href), favorite] as const)
      .filter(([slug]) => slug.length > 0)
  );

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Planifica"
        title="Rutas sugeridas"
        description="Recorre rutas curadas por tiempo, transporte y presupuesto. Filtra, compara y guarda tu itinerario en el planificador."
        actions={
          <>
            <Button
              href="/planificador"
              icon={<Icon name="route" className="h-4 w-4" />}
            >
              Ir al planificador
            </Button>
            <Button
              variant="outline"
              href={`/planificador?destino=${routes[0]?.slug ?? ""}`}
              icon={<Icon name="plus" className="h-4 w-4" />}
            >
              Crear ruta
            </Button>
          </>
        }
      />

      <RouteExplorer
        routes={routes}
        routeDetails={routeDetails}
        favoriteBySlug={favoriteBySlug}
      />

      <div className="rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-label-lg text-on-surface">Datos de ejemplo</p>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Las rutas, precios, tiempos y paradas son datos mock para
              explorar la experiencia. Antes de viajar, confirma horarios,
              estado de la ruta y costos con el local o el operador.
            </p>
          </div>
          <Button
            href="/planificador"
            variant="ghost"
            icon={<Icon name="arrow-right" className="h-4 w-4" />}
          >
            Planificar con tus datos
          </Button>
        </div>
      </div>
    </div>
  );
}