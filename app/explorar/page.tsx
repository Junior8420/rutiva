import { ModulePlaceholder } from "@/components/ModulePlaceholder";

export default function ExplorarPage() {
  return (
    <ModulePlaceholder
      title="Explorar"
      description="Busca y filtra destinos por departamento, provincia, distrito, categoría, intereses, presupuesto, tiempo y transporte."
      note="El buscador y los filtros usarán el modelo territorial y de categorías. El modo de transporte admite moto, auto, caminata, turismo y transporte público."
    />
  );
}