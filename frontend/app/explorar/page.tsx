import { Icon } from "@/components/app/Icon";
import { ExploreExplorer } from "@/components/modules/ExploreExplorer";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Category } from "@/lib/rutivaData";

export const instant = false;

const CATEGORY_VALUES: Category[] = [
  "cultura",
  "gastronomia",
  "playas",
  "naturaleza",
  "motero",
];

export default async function ExplorarPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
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
            <Button href="/planificador" icon={<Icon name="route" className="h-4 w-4" />}>
              Planificar ruta
            </Button>
          </>
        }
      />
      <ExploreExplorer initialCategory={initialCategory} />
    </div>
  );
}