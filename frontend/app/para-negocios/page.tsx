import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { BusinessInterestForm } from "@/components/modules/BusinessInterestForm";
import { BusinessPartnerLanding } from "@/components/modules/BusinessPartnerLanding";

// El layout lee la sesion (visitante vs app), asi que esta pagina es dinamica.
export const instant = false;


export default function ParaNegociosPage() {
  return (
    <div className="flex flex-col gap-4 pb-24 lg:pb-0">
      <PageHeader
        eyebrow="Para negocios"
        title="Haz que tu negocio sea parte de Rutiva"
        description="Publica tu ficha, muestra tus servicios y recibe visitantes que ya están planificando su viaje por Piura."
        actions={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-end">
            <Button
              href="#ejemplos"
              variant="outline"
              icon={<Icon name="grid" className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              Ver ejemplos
            </Button>
            <Button
              href="#solicitud"
              icon={<Icon name="send" className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              Solicitar acceso
            </Button>
          </div>
        }
      />

      <BusinessPartnerLanding />

      <section id="solicitud" className="scroll-mt-24">
        <BusinessInterestForm />
      </section>
    </div>
  );
}