"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/app/Icon";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <Icon name="flag" className="h-12 w-12 text-amber-vivid" />
      <h1 className="text-display-sm text-on-surface">
        Algo no salió bien
      </h1>
      <p className="max-w-md text-body-sm text-on-surface-variant">
        No pudimos cargar esta sección. Puede ser un problema temporal de
        conexión con nuestros servidores.
      </p>
      <div className="flex gap-3">
        <Button onClick={reset}>Reintentar</Button>
        <Button href="/" variant="outline">
          Volver al inicio
        </Button>
      </div>
      {process.env.NODE_ENV === "development" && error.digest ? (
        <p className="text-label-sm text-on-surface-variant">
          digest: {error.digest}
        </p>
      ) : null}
    </div>
  );
}
