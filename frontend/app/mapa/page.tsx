import { MapExplorer } from "@/components/modules/MapExplorer";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDestinations } from "@/lib/api";

export const instant = false;

export default async function MapaPage() {
  const destinations = await getDestinations();
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Explorar"
        title="Mapa"
        description="Mapa con marcadores de destinos, negocios y descubrimientos, y enlaces a aplicaciones de navegación."
        actions={
          <>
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
      <MapExplorer destinations={destinations} />
    </div>
  );
}