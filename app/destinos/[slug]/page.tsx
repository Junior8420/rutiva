import { ModulePlaceholder } from "@/components/ModulePlaceholder";

export const instant = false;

export default async function DestinoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <ModulePlaceholder
      title={`Destino: ${slug}`}
      description="Detalle del destino: descripción, imágenes, ubicación, servicios, recomendaciones y datos de acceso."
      note="La ficha completa se construirá sobre el modelo de datos de destinos y fotografías. La ubicación puede mostrar referencias generales para proteger sitios sensibles."
    />
  );
}