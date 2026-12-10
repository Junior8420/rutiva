import Link from "next/link";
import { Icon } from "@/components/app/Icon";

export function PlannerCard() {
  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-outline-variant bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center gap-2">
        <Icon name="route" className="h-5 w-5 shrink-0 text-amber-vivid" />
        <h2 className="text-headline-md text-on-surface">Rutas sugeridas</h2>
      </div>

      <p className="text-body-sm text-on-surface-variant">
        Recorre rutas curadas por tiempo, transporte y presupuesto. Filtra,
        compara y guarda tus itinerarios favoritos.
      </p>

      <Link
        href="/rutas"
        className="mt-auto flex min-h-[44px] w-full items-center justify-center rounded-full bg-amber-vivid text-label-lg text-forest-deep"
      >
        Ver rutas <span aria-hidden>→</span>
      </Link>
    </article>
  );
}