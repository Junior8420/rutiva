import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/app/Icon";

// La 404 también pasa por el layout (que lee la sesión), así que es dinámica.
export const instant = false;

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <Icon name="compass" className="h-12 w-12 text-tertiary" />
      <h1 className="text-display-sm text-on-surface">
        Esta página no existe
      </h1>
      <p className="max-w-md text-body-sm text-on-surface-variant">
        El enlace que seguiste no corresponde a ninguna sección de Rutiva.
        Explora destinos, rutas o negocios desde el inicio.
      </p>
      <div className="flex gap-3">
        <Button href="/">Volver al inicio</Button>
        <Button href="/explorar" variant="outline">
          Explorar destinos
        </Button>
      </div>
    </div>
  );
}
