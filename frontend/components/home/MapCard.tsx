import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";

export function MapCard() {
  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-outline-variant bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Icon name="pin" className="h-5 w-5 shrink-0 text-on-surface" />
          <h2 className="text-headline-md text-on-surface">Mapa Interactivo</h2>
        </div>
        <Link
          href="/mapa"
          className="shrink-0 text-label-lg text-tertiary hover:underline"
        >
          Ver mapa →
        </Link>
      </div>

      <div className="relative h-44 overflow-hidden rounded-2xl border border-outline-variant bg-surface-variant sm:h-56">
        <svg
          viewBox="0 0 600 220"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          role="img"
          aria-label="Mapa ilustrado de rutas turísticas en Piura y Morropón"
        >
          <rect width="600" height="220" fill="#EAE8E1" />
          <path d="M0 0H140C120 60 160 120 110 220H0Z" fill="#C8E9E7" />
          <path d="M220 20 320 10 420 50 590 30V220H220V20Z" fill="#DDE4E3" />
          <path
            d="M90 180 230 120 380 140 520 70"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M180 30 230 120l30 85"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M210 155c65-45 130-18 200-46 50-20 105-40 125-60"
            fill="none"
            stroke="#1B7A5E"
            strokeWidth="4"
            strokeDasharray="8 4"
            strokeLinecap="round"
          />
        </svg>

        <span className="absolute left-24 top-12 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-tertiary text-on-tertiary shadow-md">
          <Icon name="mountain" className="h-4 w-4" />
        </span>
        <span className="absolute left-48 top-24 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-amber-vivid text-forest-deep shadow-md">
          <Icon name="utensils" className="h-4 w-4" />
        </span>
        <span className="absolute bottom-6 left-56 h-4 w-4 rounded-full border-2 border-white bg-sky-accent shadow-md" />
        <span className="absolute bottom-5 right-36 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-on-primary shadow-md">
          <Icon name="motorcycle" className="h-4 w-4" />
        </span>

        <div className="absolute right-12 top-3 flex max-w-[240px] items-center gap-2 rounded-lg border border-outline-variant bg-white p-2 shadow-md">
          <Image
            src="/images/rutiva/album-catarata.jpg"
            alt="Catarata Escondida de Morropón"
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded object-cover"
          />
          <div className="min-w-0">
            <p className="text-label-sm leading-tight text-on-surface">
              Catarata Escondida de Morropón
            </p>
            <p className="text-body-sm text-on-surface-variant">
              Naturaleza • 1 h 45 min
            </p>
          </div>
        </div>

        <div className="absolute bottom-3 right-3 overflow-hidden rounded border border-outline-variant bg-white shadow-sm">
          <button
            type="button"
            aria-label="Acercar mapa"
            className="flex h-11 w-11 items-center justify-center border-b border-outline-variant font-headline text-title-md"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Alejar mapa"
            className="flex h-11 w-11 items-center justify-center font-headline text-title-md"
          >
            −
          </button>
        </div>
      </div>
    </article>
  );
}