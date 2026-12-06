import { PlannerExplorer } from "@/components/modules/PlannerExplorer";
import { PageHeader } from "@/components/ui/PageHeader";

export const instant = false;

export default async function PlanificadorPage({
  searchParams,
}: {
  searchParams: Promise<{ destino?: string }>;
}) {
  const { destino } = await searchParams;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Planifica"
        title="Planifica tu viaje"
        description="Selecciona origen, destino, duración, transporte, presupuesto e intereses para recibir un itinerario sugerido."
      />
      <PlannerExplorer initialSlug={destino} />
    </div>
  );
}