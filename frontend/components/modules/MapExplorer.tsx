"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/app/Icon";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { CATEGORY_META, type Destination } from "@/lib/rutivaData";

const positions: Record<string, { x: number; y: number }> = {
  "plaza-armas": { x: 36, y: 58 },
  "catacaos-catedral": { x: 64, y: 34 },
  "museo-grau": { x: 42, y: 48 },
  "playas-verloren": { x: 74, y: 70 },
  "catarata-morropon": { x: 55, y: 24 },
  "cerro-culan": { x: 24, y: 34 },
  "tarapaca-centro": { x: 48, y: 55 },
  "ruta-costera": { x: 80, y: 48 },
  "casona-grau": { x: 34, y: 52 },
  "menu-piura": { x: 52, y: 44 },
};

export function MapExplorer({ destinations }: { destinations: Destination[] }) {
  const [selectedSlug, setSelectedSlug] = useState(destinations[0]?.slug);
  const [zoom, setZoom] = useState(1);
  const selected = destinations.find((destination) => destination.slug === selectedSlug);

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-3xl border border-outline-variant/70 bg-white p-3 shadow-sm sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-headline-md text-on-surface">Explorar el mapa</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Toca un marcador para ver el destino y la ruta recomendada.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="green">
              <Icon name="check" className="h-3.5 w-3.5" />
              {destinations.length} lugares
            </Badge>
            <Link
              href="/rutas"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-outline-variant bg-white px-3 text-label-sm font-semibold text-on-surface hover:bg-surface-container-low"
            >
              <Icon name="route" className="h-4 w-4" />
              Ver rutas
            </Link>
          </div>
        </div>

        <div className="relative mt-3 h-[420px] overflow-hidden rounded-2xl border border-outline-variant/70 bg-surface-variant sm:h-[520px]">
          <div
            className="absolute inset-0 transition-transform duration-200 ease-out"
            style={{ transform: `scale(${zoom})` }}
          >
          <svg
            viewBox="0 0 800 400"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Mapa ilustrado de rutas turísticas alrededor de Piura"
          >
            <rect width="800" height="400" fill="#EAE8E1" />
            <path d="M0 0H180C140 70 210 140 160 220S130 350 170 400H0Z" fill="#C8E9E7" />
            <path d="M230 10 360 0 480 45 690 25 800 10V400H230V10Z" fill="#DDE4E3" />
            <path d="M0 300C120 250 180 320 300 300s220-90 340-50 180 40 260 20v130H0Z" fill="#C8E9E7" />
            <path
              d="M0 330C140 290 240 340 380 315s260-90 420-45"
              fill="none"
              stroke="#7EC8E3"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M110 330 220 230 330 260 470 160 620 200 720 110"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M110 330 220 230 330 260 470 160 620 200 720 110"
              fill="none"
              stroke="#1B7A5E"
              strokeWidth="3"
              strokeDasharray="10 6"
              strokeLinecap="round"
            />
            <path d="M300 40v320M120 200h560" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
          </svg>

          {destinations.map((destination) => {
            const position = positions[destination.slug] ?? { x: 50, y: 50 };
            const active = destination.slug === selectedSlug;
            const category = CATEGORY_META[destination.category];

            return (
              <button
                key={destination.slug}
                type="button"
                onClick={() => setSelectedSlug(destination.slug)}
                aria-label={`Seleccionar ${destination.name}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 transition focus-visible:outline-none ${
                  active ? "z-20" : "z-10 hover:z-20"
                }`}
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-md transition ${
                    active
                      ? "scale-110 border-white text-white"
                      : "border-white text-forest-deep"
                  } ${category.className}`}
                >
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                {active ? (
                  <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-forest-deep px-2 py-1 text-[10px] font-semibold text-white">
                    {destination.name}
                  </span>
                ) : null}
              </button>
            );
          })}

          </div>

          <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setZoom((value) => Math.min(2, +(value + 0.25).toFixed(2)))}
              aria-label="Acercar mapa"
              className="flex h-11 w-11 items-center justify-center border-b border-outline-variant font-headline text-title-md"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => setZoom((value) => Math.max(1, +(value - 0.25).toFixed(2)))}
              aria-label="Alejar mapa"
              className="flex h-11 w-11 items-center justify-center font-headline text-title-md"
            >
              −
            </button>
          </div>

          {selected ? (
            <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-outline-variant/70 bg-white/95 p-3 shadow-lg backdrop-blur sm:right-80">
              <div className="flex items-start gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={selected.image}
                    alt={selected.alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-label-sm leading-tight text-on-surface">{selected.name}</p>
                    <Rating value={selected.rating} reviews={selected.reviews} />
                  </div>
                  <p className="mt-0.5 text-label-sm text-on-surface-variant">
                    {selected.location} · {selected.duration}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Link
                      href={`/destinos/${selected.slug}`}
                      className="rounded-full bg-primary px-3 py-1.5 text-label-sm font-semibold text-on-primary"
                    >
                      Ver ficha
                    </Link>
                    <Link
                      href={`/rutas?destino=${selected.slug}`}
                      className="rounded-full border border-outline-variant px-3 py-1.5 text-label-sm font-semibold text-on-surface hover:bg-surface-container-low"
                    >
                      <Icon name="route" className="mr-1 inline h-3.5 w-3.5" />
                      Ruta
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => {
          const category = CATEGORY_META[destination.category];
          const active = destination.slug === selectedSlug;
          return (
            <button
              key={destination.slug}
              type="button"
              onClick={() => setSelectedSlug(destination.slug)}
              aria-pressed={active}
              className={`flex items-center gap-3 rounded-2xl border bg-white p-3 text-left shadow-sm transition hover:shadow-md ${
                active ? "border-tertiary ring-2 ring-tertiary/20" : "border-outline-variant/70"
              }`}
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={destination.image}
                  alt={destination.alt}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${category.className}`}
                  >
                    <Icon name={category.icon} className="h-3.5 w-3.5" />
                  </span>
                  <p className="truncate text-label-sm text-on-surface">{destination.name}</p>
                </div>
                <p className="mt-0.5 truncate text-label-sm text-on-surface-variant">
                  {destination.location} · {destination.duration}
                </p>
              </div>
              <Rating value={destination.rating} />
            </button>
          );
        })}
      </div>
    </div>
  );
}