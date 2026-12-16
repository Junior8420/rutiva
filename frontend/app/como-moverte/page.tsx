import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { TransportExplorer } from "@/components/modules/TransportExplorer";

// El layout lee la sesion (visitante vs app), asi que esta pagina es dinamica.
export const instant = false;


export default function ComoMovertePage() {
  return (
    <div className="flex flex-col gap-4 pb-24 lg:pb-0">
      <PageHeader
        eyebrow="Moverte"
        title="Cómo moverte"
        description="Compara moto, auto, caminata, turismo y transporte público. Elige según tiempo, presupuesto, seguridad y tipo de recorrido."
        actions={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-end">
            <Button
              href="#comparativa"
              variant="outline"
              icon={<Icon name="list" className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              Ver tabla comparativa
            </Button>
            <Button
              href="/rutas"
              icon={<Icon name="route" className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              Ver rutas
            </Button>
          </div>
        }
      />

      <TransportExplorer />

      <div className="rounded-2xl bg-amber-gold/15 p-4 text-sm text-forest-deep">
        <p className="font-semibold">Estimaciones, no tarifas oficiales</p>
        <p className="mt-1 text-body-sm">
          Los costos, tiempos y frecuencias de esta página son ejemplos para
          planificar. Revisa el clima, el estado de la vía y los horarios con el
          local o el operador antes de salir.
        </p>
      </div>
    </div>
  );
}