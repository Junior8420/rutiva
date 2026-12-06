"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  TRANSPORT_COMPARISON,
  TRANSPORT_MODES,
  TRANSPORT_ROUTES,
  TRANSPORT_TIPS,
  type TransportModeData,
} from "@/lib/rutivaData";

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-surface-container-low p-3">
      <p className="text-label-sm font-semibold text-on-surface-variant">
        {label}
      </p>
      <p className="mt-1 text-body-sm text-on-surface">{value}</p>
    </div>
  );
}

function ModeCard({
  mode,
  selected,
  onSelect,
  className = "",
}: {
  mode: TransportModeData;
  selected: boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex h-full flex-col gap-2 rounded-3xl border p-4 text-left transition ${className} ${
          selected
            ? "border-amber-vivid bg-amber-gold/10 shadow-md ring-2 ring-amber-vivid/20"
            : "border-outline-variant bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-md"
        }`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full ${
          selected ? "bg-amber-vivid text-forest-deep" : "bg-surface-container-low text-tertiary"
        }`}
      >
        <Icon name={mode.icon} className="h-5 w-5" />
      </span>
      <p className="text-title-md text-on-surface">{mode.name}</p>
      <p className="text-body-sm text-on-surface-variant">{mode.idealFor}</p>
      <div className="mt-auto flex flex-col gap-1 border-t border-outline-variant/60 pt-3 text-label-sm text-on-surface-variant">
        <span className="inline-flex items-center gap-1">
          <Icon name="wallet" className="h-4 w-4" />
          {mode.cost}
        </span>
        <span className="inline-flex items-center gap-1">
          <Icon name="clock" className="h-4 w-4" />
          {mode.time}
        </span>
      </div>
    </button>
  );
}

function ComparisonMobileRow({ row }: { row: (typeof TRANSPORT_COMPARISON)[number] }) {
  return (
    <div className="rounded-2xl border border-outline-variant/70 bg-white p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-label-sm font-semibold text-on-surface">{row.mode}</p>
        <Badge>Confort: {row.comfort}</Badge>
      </div>
      <div className="mt-2 grid grid-cols-1 gap-2 text-label-sm sm:grid-cols-2">
        <div>
          <p className="font-semibold text-on-surface-variant">Para qué sirve</p>
          <p className="mt-0.5 text-on-surface">{row.bestFor}</p>
        </div>
        <div>
          <p className="font-semibold text-on-surface-variant">Costo</p>
          <p className="mt-0.5 text-on-surface">{row.cost}</p>
        </div>
        <div>
          <p className="font-semibold text-on-surface-variant">Tiempo</p>
          <p className="mt-0.5 text-on-surface">{row.time}</p>
        </div>
        <div>
          <p className="font-semibold text-on-surface-variant">Cobertura</p>
          <p className="mt-0.5 text-on-surface">{row.coverage}</p>
        </div>
        <div>
          <p className="font-semibold text-on-surface-variant">Seguridad</p>
          <p className="mt-0.5 text-on-surface">{row.safety}</p>
        </div>
      </div>
    </div>
  );
}

export function TransportExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(
    TRANSPORT_MODES[0].slug,
  );
  const selected =
    TRANSPORT_MODES.find((mode) => mode.slug === selectedSlug) ??
    TRANSPORT_MODES[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 sm:px-0 lg:grid-cols-3 xl:grid-cols-5">
        {TRANSPORT_MODES.map((mode) => (
          <ModeCard
            key={mode.slug}
            mode={mode}
            className="min-w-[78%] shrink-0 snap-start sm:min-w-0"
            selected={mode.slug === selected.slug}
            onSelect={() => setSelectedSlug(mode.slug)}
          />
        ))}
      </div>
      <p className="mt-1 text-center text-label-sm text-on-surface-variant sm:hidden">
        Desliza para ver más{" "}
        <Icon name="arrow-right" className="ml-1 inline h-3 w-3" />
      </p>

      <div className="flex flex-col gap-4">
        <section className="flex flex-col gap-3 rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
                <Icon name={selected.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-label-sm text-on-surface-variant">Modo seleccionado</p>
                <h2 className="text-headline-md text-on-surface">{selected.name}</h2>
              </div>
            </div>
            <Badge variant="green">Estimado</Badge>
          </div>

          <p className="text-body-sm text-on-surface-variant">
            {selected.description}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <DetailItem label="Ideal para" value={selected.idealFor} />
            <DetailItem label="Costo aprox." value={selected.cost} />
            <DetailItem label="Tiempo" value={selected.time} />
            <DetailItem label="Cobertura" value={selected.coverage} />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-tertiary/20 bg-tertiary-container/40 p-3">
              <p className="inline-flex items-center gap-1 text-label-sm font-semibold text-on-tertiary-container">
                <Icon name="check" className="h-4 w-4" />
                Ventajas
              </p>
              <ul className="mt-2 flex flex-col gap-1 text-label-sm text-on-surface-variant">
                {selected.advantages.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-error/20 bg-error-container/30 p-3">
              <p className="inline-flex items-center gap-1 text-label-sm font-semibold text-error">
                <Icon name="flag" className="h-4 w-4" />
                Advertencias
              </p>
              <ul className="mt-2 flex flex-col gap-1 text-label-sm text-on-surface-variant">
                {selected.warnings.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <Button
            href="/planificador"
            className="mt-1 w-full"
            icon={<Icon name="route" className="h-4 w-4" />}
          >
            Agregar al planificador
          </Button>
        </section>

        <section id="comparativa" className="min-w-0 rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-headline-md text-on-surface">
                Tabla comparativa
              </h2>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Costos, tiempos y alcance aproximados por modo.
              </p>
            </div>
            <Badge variant="amber">Precios estimados</Badge>
          </div>

          <div className="mt-4 hidden overflow-x-auto xl:block">
            <table className="w-full min-w-[860px] border-collapse text-left text-body-sm">
              <thead>
                <tr className="border-b border-outline-variant/70">
                  <th className="p-3 text-label-sm font-semibold text-on-surface-variant">
                    Modo
                  </th>
                  <th className="p-3 text-label-sm font-semibold text-on-surface-variant">
                    Para qué sirve
                  </th>
                  <th className="p-3 text-label-sm font-semibold text-on-surface-variant">
                    Costo
                  </th>
                  <th className="p-3 text-label-sm font-semibold text-on-surface-variant">
                    Tiempo
                  </th>
                  <th className="p-3 text-label-sm font-semibold text-on-surface-variant">
                    Confort
                  </th>
                  <th className="p-3 text-label-sm font-semibold text-on-surface-variant">
                    Seguridad
                  </th>
                  <th className="p-3 text-label-sm font-semibold text-on-surface-variant">
                    Cobertura
                  </th>
                </tr>
              </thead>
              <tbody>
                {TRANSPORT_COMPARISON.map((row) => (
                  <tr
                    key={row.mode}
                    className="border-b border-outline-variant/50 align-top last:border-0"
                  >
                    <td className="p-3 font-semibold text-on-surface">{row.mode}</td>
                    <td className="p-3 text-on-surface-variant">{row.bestFor}</td>
                    <td className="p-3 text-on-surface">{row.cost}</td>
                    <td className="p-3 text-on-surface-variant">{row.time}</td>
                    <td className="p-3 text-on-surface-variant">{row.comfort}</td>
                    <td className="p-3 text-on-surface-variant">{row.safety}</td>
                    <td className="p-3 text-on-surface-variant">{row.coverage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 xl:hidden">
            {TRANSPORT_COMPARISON.map((row) => (
              <ComparisonMobileRow key={row.mode} row={row} />
            ))}
          </div>

          <p className="mt-3 text-label-sm text-on-surface-variant">
            Precios y frecuencias son estimaciones; confirma con el local o el
            conductor.
          </p>
        </section>
      </div>

      <section>
        <SectionHeader
          title="Un recorrido por modo"
          description="Tres ejemplos para ver cómo se combinan transporte, paradas y costo."
          icon="route"
          actionLabel="Ir al planificador"
          href="/planificador"
        />
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TRANSPORT_ROUTES.map((route) => (
            <article
              key={route.slug}
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={route.image}
                  alt={route.alt}
                  fill
                  sizes="(min-width:1280px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-label-sm font-semibold text-on-surface">
                  {route.mode}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="text-title-md text-on-surface">{route.name}</h3>
                <p className="text-body-sm text-on-surface-variant">
                  {route.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-label-sm text-on-surface-variant">
                  <span className="inline-flex items-center gap-1">
                    <Icon name="clock" className="h-4 w-4" />
                    {route.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Icon name="wallet" className="h-4 w-4" />
                    {route.cost}
                  </span>
                </div>
                <ol className="mt-1 flex flex-col gap-1 border-t border-outline-variant/60 pt-2 text-label-sm">
                  {route.stops.map((stop) => (
                    <li
                      key={`${stop.time}-${stop.name}`}
                      className="flex items-start justify-between gap-2"
                    >
                      <span className="text-on-surface-variant">{stop.name}</span>
                      <span className="shrink-0 text-on-surface-variant">
                        {stop.time}
                      </span>
                    </li>
                  ))}
                </ol>
                <Button
                  href="/planificador"
                  variant="outline"
                  size="sm"
                  className="mt-2 w-full"
                >
                  Ver ruta
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader
          title="Consejos y seguridad"
          description="Lo que conviene revisar antes de elegir un modo de transporte."
          icon="lock"
        />
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {TRANSPORT_TIPS.map((tip) => (
            <details
              key={tip.title}
              className="group rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-label-sm font-semibold text-on-surface [&::-webkit-details-marker]:hidden">
                {tip.title}
                <Icon
                  name="chevron-down"
                  className="h-4 w-4 shrink-0 text-on-surface-variant transition group-open:rotate-180"
                />
              </summary>
              <p className="mt-2 text-body-sm text-on-surface-variant">
                {tip.text}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-primary p-5 text-on-primary sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-label-sm uppercase tracking-wider text-on-primary-container">
              ¿No sabes qué elegir?
            </p>
            <h2 className="mt-1 font-display text-2xl leading-tight text-white">
              No estás seguro de qué modo elegir
            </h2>
            <p className="mt-1 text-body-sm text-on-primary-container">
              Usa el planificador para combinar transporte, paradas y presupuesto.
              Si necesitas apoyo, elige el modo que mejor se adapte a tu
              movilidad.
            </p>
          </div>
          <Button
            href="/planificador"
            icon={<Icon name="arrow-right" className="h-4 w-4" />}
          >
            Ir al planificador
          </Button>
        </div>
        <p className="mt-3 text-label-sm text-on-primary-container">
          Los precios y tiempos son estimaciones. Confirma condiciones y
          disponibilidad con el local o el operador.
        </p>
      </section>
    </div>
  );
}