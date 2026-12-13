import { GooglePlacesMap } from "@/components/modules/GooglePlacesMap";
import { colorForCategory } from "@/lib/mapData";
import { type MapPlace } from "@/lib/mapData";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/app/Icon";
import { getBusinesses, getDestinations } from "@/lib/api";

export const instant = false;

export default async function MapaPage() {
  const [destinations, businesses] = await Promise.all([
    getDestinations(),
    getBusinesses(),
  ]);

  // Todos los lugares turisticos (destinos + negocios) con coordenadas reales.
  const places: MapPlace[] = [
    ...destinations
      .filter((d) => d.lat != null && d.lng != null)
      .map((d) => ({
        key: `destino-${d.slug}`,
        name: d.name,
        lat: d.lat as number,
        lng: d.lng as number,
        color: colorForCategory(d.category),
        href: `/destinos/${d.slug}`,
        subtitle: d.subtitle,
      })),
    ...businesses
      .filter((b) => b.lat != null && b.lng != null)
      .map((b) => ({
        key: `negocio-${b.slug}`,
        name: b.name,
        lat: b.lat as number,
        lng: b.lng as number,
        color: colorForCategory(b.category === "servicio" ? "negocio" : b.category),
        href: `/empresas`,
        subtitle: `${b.type} · ${b.address}`,
      })),
  ];

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Explorar"
        title="Mapa"
        description="Todos los lugares turísticos de Piura en un mapa real de Google: toca un marcador para ver el destino y navegar hasta él."
        actions={
          <>
            <Badge variant="green">
              <Icon name="check" className="h-3.5 w-3.5" />
              {places.length} lugares en el mapa
            </Badge>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Piura%2C+Peru"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-amber-vivid px-4 text-sm font-semibold text-forest-deep"
            >
              <span aria-hidden>↗</span> Abrir en mapas
            </a>
          </>
        }
      />

      <section className="rounded-3xl border border-outline-variant/70 bg-white p-3 shadow-sm sm:p-4">
        <h2 className="text-headline-md text-on-surface">Lugares turísticos de Piura</h2>
        <p className="mt-1 text-body-sm text-on-surface-variant">
          Destinos (playas, cultura, naturaleza) y negocios locales. Toca un
          marcador para ver su nombre y entrar a su ficha.
        </p>
        <div className="mt-3">
          <GooglePlacesMap places={places} apiKey={apiKey} height="520px" />
        </div>
      </section>
    </div>
  );
}
