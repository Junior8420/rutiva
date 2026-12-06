import Link from "next/link";
import { Icon, type IconName } from "@/components/app/Icon";

const stickers: Array<{
  name: string;
  icon: IconName;
  className: string;
}> = [
  {
    name: "Corazón Piurano",
    icon: "heart",
    className: "border-amber-vivid bg-amber-gold/20 text-amber-vivid",
  },
  {
    name: "Maestro Artesano",
    icon: "star",
    className: "border-tertiary bg-tertiary-container text-tertiary",
  },
  {
    name: "El Navegante",
    icon: "anchor",
    className: "border-sky-accent bg-sky-accent/20 text-primary",
  },
  {
    name: "Guardián del Mar",
    icon: "lock",
    className: "border-outline-variant bg-surface-container-high text-on-surface-variant",
  },
  {
    name: "Ruta del Chabélo",
    icon: "lock",
    className: "border-outline-variant bg-surface-container-high text-on-surface-variant",
  },
];

export function StickerCollection() {
  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-outline-variant bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <Icon
            name="sticker"
            className="h-5 w-5 shrink-0 text-amber-vivid"
          />
          <h2 className="text-title-md text-on-surface">
            Tus logros y stickers para tu aventura
          </h2>
        </div>
        <Link
          href="/estampitas"
          className="shrink-0 text-label-lg text-tertiary hover:underline"
        >
          Ver colección →
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {stickers.map((sticker) => (
          <div
            key={sticker.name}
            className="flex flex-col items-center gap-1 text-center"
          >
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-full border-2 ${sticker.className}`}
            >
              <Icon name={sticker.icon} className="h-7 w-7" />
            </span>
            <span className="text-label-sm leading-tight text-on-surface">
              {sticker.name}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 border-t border-outline-variant pt-4">
        <div className="relative h-16 w-16 shrink-0">
          <svg
            viewBox="0 0 64 64"
            className="h-16 w-16 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#EAE8E1"
              strokeWidth="6"
            />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#F28C18"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="163.36"
              strokeDashoffset="98"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-headline text-title-md text-on-surface tabular-nums">
            2/5
          </span>
        </div>
        <div>
          <p className="text-label-sm text-on-surface">Colección completa</p>
          <p className="text-body-sm text-on-surface-variant">
            2 de 5 stickers desbloqueados
          </p>
        </div>
      </div>
    </article>
  );
}