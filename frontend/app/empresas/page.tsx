import { Icon } from "@/components/app/Icon";
import { BusinessExplorer } from "@/components/modules/BusinessExplorer";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getBusinesses } from "@/lib/api";

const steps = [
  {
    icon: "search" as const,
    title: "Encuentra",
    text: "Busca prestadores, restaurantes, talleres y rutas por tipo, zona o servicio.",
  },
  {
    icon: "star" as const,
    title: "Compara",
    text: "Revisa calificaciones, precios, horarios y servicios antes de reservar.",
  },
  {
    icon: "send" as const,
    title: "Contáctanos",
    text: "Escríbele al negocio y coordina tu visita o reserva desde la ficha.",
  },
];

export const instant = false;

export default async function EmpresasPage() {
  const businesses = await getBusinesses();
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Servicios"
        title="Empresas"
        description="Perfiles de prestadores turísticos, servicios y experiencias disponibles para viajeros. Encuentra opciones confiables para tu próximo plan."
        actions={
          <Button href="/perfil" icon={<Icon name="plus" className="h-4 w-4" />}>
            Publicar negocio
          </Button>
        }
      />

      <BusinessExplorer businesses={businesses} />

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.title}
            className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
              <Icon name={step.icon} className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-title-md text-on-surface">{step.title}</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">{step.text}</p>
          </div>
        ))}
      </section>

      <section>
        <SectionHeader
          title="Categorías populares"
          description="Descubre servicios por tipo de experiencia."
          icon="grid"
          actionLabel="Explorar destinos"
          href="/explorar"
        />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {["Restaurantes", "Transporte", "Tours", "Alojamiento", "Artesanía", "Talleres"].map((category, index) => (
            <div
              key={category}
              className="rounded-2xl border border-outline-variant/70 bg-white p-4 text-center shadow-sm"
            >
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-tertiary">
                <Icon
                  name={["utensils", "motorcycle", "route", "pin", "landmark", "users"][index] as "utensils" | "motorcycle" | "route" | "pin" | "landmark" | "users"}
                  className="h-5 w-5"
                />
              </span>
              <p className="mt-2 text-label-sm text-on-surface">{category}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}