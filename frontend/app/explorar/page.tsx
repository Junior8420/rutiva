import { Icon } from "@/components/app/Icon";
import { ExploreExplorer } from "@/components/modules/ExploreExplorer";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { createClient } from "@/lib/supabase/server";
import { getFavorites, getDestinations } from "@/lib/api";
import type { Favorite, Category } from "@/lib/rutivaData";

const CATEGORY_VALUES: Category[] = [
  "cultura",
  "gastronomia",
  "playas",
  "naturaleza",
  // "motero" fuera de explorar: es un modo de transporte (se elige en el
  // planificador después de seleccionar los destinos).
];

export const instant = false;

export default async function ExplorarPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const destinations = await getDestinations();

  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  let favorites: Favorite[] = [];
  if (session?.access_token) {
    try {
      favorites = await getFavorites(session.access_token);
    } catch {
      favorites = [];
    }
  }
  const savedFavorites = Object.fromEntries(
    favorites.map((favorite) => [favorite.href, favorite]),
  );

  const initialCategory = CATEGORY_VALUES.includes(categoria as Category)
    ? (categoria as Category)
    : "todas";

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Descubrir"
        title="Explorar"
        description="Busca y filtra destinos por categoría, lugar e interés. Encuentra experiencias para un paseo corto o una aventura de varios días."
        actions={
          <>
            <Button href="/mapa" variant="outline" icon={<Icon name="map" className="h-4 w-4" />}>
              Ver mapa
            </Button>
            <Button href="/rutas" icon={<Icon name="route" className="h-4 w-4" />}>
              Ver rutas
            </Button>
          </>
        }
      />
      <ExploreExplorer
        destinations={destinations}
        initialCategory={initialCategory}
        savedFavorites={savedFavorites}
      />
    </div>
  );
}