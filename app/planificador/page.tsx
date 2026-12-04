import { ModulePlaceholder } from "@/components/ModulePlaceholder";

export default function PlanificadorPage() {
  return (
    <ModulePlaceholder
      title="Planificador"
      description="Selecciona origen, duración, transporte, presupuesto e intereses para recibir un itinerario sugerido."
      note="Modos: Motero, Auto, Caminante y Turismo, con transporte público como alternativa. Los cálculos de distancia y duración dependerán del proveedor de mapas; los precios se marcarán como confirmados o estimados."
    />
  );
}