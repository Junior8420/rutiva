import Link from "next/link";
import { Icon, type IconName } from "@/components/app/Icon";

const fields: Array<{
  label: string;
  value: string;
  icon: IconName;
}> = [
  { label: "Desde", value: "Piura ciudad", icon: "pin" },
  { label: "Transporte", value: "Moto lineal", icon: "motorcycle" },
  { label: "Presupuesto", value: "S/ 80", icon: "wallet" },
  { label: "Tiempo", value: "1 día", icon: "clock" },
];

export function PlannerCard() {
  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-outline-variant bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center gap-2">
        <Icon name="motorcycle" className="h-5 w-5 shrink-0 text-amber-vivid" />
        <h2 className="text-headline-md text-on-surface">Planifica tu viaje</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {fields.map((field) => (
          <label key={field.label} className="flex flex-col gap-1">
            <span className="text-label-sm text-on-surface-variant">
              {field.label}
            </span>
            <span className="relative flex items-center">
              <Icon
                name={field.icon}
                className="pointer-events-none absolute left-2.5 h-4 w-4 text-on-surface-variant"
              />
              <input
                readOnly
                value={field.value}
                className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-surface-container-low py-2 pl-8 pr-3 text-body-sm font-medium text-on-surface"
              />
            </span>
          </label>
        ))}
      </div>

      <Link
        href="/planificador"
        className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-amber-vivid text-label-lg text-forest-deep"
      >
        Generar mi ruta <span aria-hidden>→</span>
      </Link>
    </article>
  );
}