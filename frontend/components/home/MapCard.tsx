import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { PlacesMap } from "@/components/modules/PlacesMap";
import { colorForCategory, type MapPlace } from "@/lib/mapData";
import { getBusinesses, getDestinations } from "@/lib/api";

export const instant = false;

/** Tarjeta del mapa real en la pantalla de inicio: los mismos lugares
 * turisticos geolocados de /mapa, en vista compacta. */
export async function MapCard() {
  const [destinations, businesses] = await Promise.all([
    getDestinations(),
    getBusinesses(),
  ]);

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

  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-outline-variant bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Icon name="pin" className="h-5 w-5 shrink-0 text-on-surface" />
          <h2 className="text-headline-md text-on-surface">Mapa Interactivo</h2>
        </div>
        <Link
          href="/mapa"
          className="shrink-0 text-label-lg text-tertiary hover:underline"
        >
          Ver mapa →
        </Link>
      </div>

      <PlacesMap places={places} height="260px" />
    </article>
  );
}
