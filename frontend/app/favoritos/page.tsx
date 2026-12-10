"use client";

import { useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { FavoritesExplorer } from "@/components/modules/FavoritesExplorer";

export default function FavoritosPage() {
  const [copied, setCopied] = useState(false);

  async function shareList() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow="Guardados"
        title="Mis favoritos"
        description="Destinos, rutas, negocios y álbumes que elegiste para tu próxima aventura. Organízalos, búscalos y comparte tu lista cuando quieras."
        actions={
          <>
            <Button
              variant="outline"
              icon={<Icon name="share" className="h-4 w-4" />}
              onClick={shareList}
            >
              {copied ? "Enlace copiado" : "Compartir lista"}
            </Button>
            <Button
              href="/explorar"
              icon={<Icon name="compass" className="h-4 w-4" />}
            >
              Explorar más
            </Button>
          </>
        }
      />

      <FavoritesExplorer />

      <div className="rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-label-lg text-on-surface">
              Datos de demostración compartidos
            </p>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Esta lista se sirve desde la base de datos para el usuario
              invitado compartido entre todos los visitantes del modo demo.
              Los precios, horarios y disponibilidad son estimaciones; la
              autenticación individual llega en una próxima fase.
            </p>
          </div>
          <Button
            href="/planificador"
            variant="ghost"
            icon={<Icon name="arrow-right" className="h-4 w-4" />}
          >
            Ir al planificador
          </Button>
        </div>
      </div>
    </div>
  );
}