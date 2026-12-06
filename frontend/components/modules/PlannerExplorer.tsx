"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  DESTINOS,
  DESTINATION_DETAIL,
  type Destination,
} from "@/lib/rutivaData";

const modes = ["Motero", "Auto", "Caminante", "Turismo"];
const interests = ["Naturaleza", "Gastronomía", "Cultura", "Playas", "Fotografía", "Historia"];

export function PlannerExplorer({ initialSlug }: { initialSlug?: string }) {
  const [origin, setOrigin] = useState("Piura ciudad");
  const [destinationSlug, setDestinationSlug] = useState(
    initialSlug ?? DESTINOS[0].slug,
  );
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10),
  );
  const [days, setDays] = useState(2);
  const [budget, setBudget] = useState("S/ 200");
  const [mode, setMode] = useState("Motero");
  const [transport, setTransport] = useState("Moto lineal");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Naturaleza",
    "Fotografía",
  ]);
  const [generated, setGenerated] = useState(false);

  const destination: Destination =
    DESTINOS.find((item) => item.slug === destinationSlug) ?? DESTINOS[0];
  const detail = DESTINATION_DETAIL[destination.slug];
  const itinerary = useMemo(() => detail?.stops ?? [], [detail]);

  const modeIcon =
    mode === "Motero"
      ? "motorcycle"
      : mode === "Caminante"
        ? "navigation"
        : mode === "Auto"
          ? "route"
          : "users";

  function toggleInterest(interest: string) {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  }

  function handleGenerate() {
    setGenerated(true);
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
        <div className="flex flex-col gap-1">
          <h2 className="text-headline-md text-on-surface">Tus datos</h2>
          <p className="text-body-sm text-on-surface-variant">
            Ajusta la ruta y recibe un itinerario con paradas sugeridas.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">Origen</span>
            <input
              type="text"
              value={origin}
              onChange={(event) => setOrigin(event.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-surface-cream px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">Destino</span>
            <select
              value={destinationSlug}
              onChange={(event) => setDestinationSlug(event.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-surface-cream px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            >
              {DESTINOS.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">Fecha</span>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-surface-cream px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">Días</span>
            <select
              value={days}
              onChange={(event) => setDays(Number(event.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-surface-cream px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            >
              {[1, 2, 3, 4, 5].map((value) => (
                <option key={value} value={value}>
                  {value} {value === 1 ? "día" : "días"}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">Presupuesto</span>
            <select
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-surface-cream px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            >
              <option>S/ 100</option>
              <option>S/ 200</option>
              <option>S/ 300</option>
              <option>S/ 500+</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">Transporte</span>
            <select
              value={transport}
              onChange={(event) => setTransport(event.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-outline-variant bg-surface-cream px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            >
              <option>Moto lineal</option>
              <option>Auto privado</option>
              <option>Caminata</option>
              <option>Turismo</option>
              <option>Transporte público</option>
            </select>
          </label>
        </div>

        <div className="mt-4">
          <p className="text-label-sm font-semibold text-on-surface-variant">Modo</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {modes.map((item) => {
              const active = mode === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition ${
                    active
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  <Icon
                    name={
                      item === "Motero"
                        ? "motorcycle"
                        : item === "Caminante"
                          ? "navigation"
                          : item === "Auto"
                            ? "route"
                            : "users"
                    }
                    className="h-4 w-4"
                  />
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <p className="text-label-sm font-semibold text-on-surface-variant">Intereses</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {interests.map((item) => {
              const active = selectedInterests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleInterest(item)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-full border px-3 text-xs font-semibold transition ${
                    active
                      ? "border-amber-vivid bg-amber-gold/20 text-forest-deep"
                      : "border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <Button
          className="mt-5 w-full"
          size="lg"
          icon={<Icon name="route" className="h-4 w-4" />}
          onClick={handleGenerate}
        >
          Generar mi ruta
        </Button>
        {generated ? (
          <p className="mt-2 flex items-center gap-1.5 text-label-sm text-tertiary">
            <Icon name="check" className="h-4 w-4" />
            Itinerario actualizado con {destination.name}.
          </p>
        ) : null}
      </section>

      <aside className="flex flex-col gap-4 lg:col-span-5">
        <div className="rounded-3xl bg-primary p-5 text-on-primary shadow-md">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-label-sm uppercase tracking-wider text-on-primary-container">
                Resumen del viaje
              </p>
              <h2 className="mt-1 text-title-md text-white">{destination.name}</h2>
              <p className="mt-1 text-body-sm text-on-primary-container">
                {origin} · {days} {days === 1 ? "día" : "días"} · {budget}
              </p>
            </div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
              <Icon name={modeIcon} className="h-5 w-5" />
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge variant="green">
              <Icon name="check" className="h-3.5 w-3.5" />
              {mode} · {transport}
            </Badge>
            <Badge>{date}</Badge>
          </div>
        </div>

        <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-headline-md text-on-surface">Itinerario sugerido</h2>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Paradas y horarios aproximados.
              </p>
            </div>
            <Badge variant="green">
              {itinerary.length || 4} paradas
            </Badge>
          </div>

          <ol className="mt-4 flex flex-col gap-3">
            {(itinerary.length > 0
              ? itinerary
              : [
                  { time: "09:00", name: "Llegada y orientación", note: "Inicio de la ruta." },
                  { time: "11:00", name: "Punto principal", note: "Parada para fotos y explicación." },
                  { time: "13:00", name: "Almuerzo local", note: "Cocina cerca del destino." },
                  { time: "16:00", name: "Regreso", note: "Llegada al punto de inicio." },
                ]
            ).map((stop, index) => (
              <li key={`${stop.time}-${stop.name}`} className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tertiary-container text-label-sm font-semibold text-on-tertiary-container">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-label-sm font-semibold text-on-surface">{stop.name}</p>
                    <span className="text-label-sm text-on-surface-variant">{stop.time}</span>
                  </div>
                  {stop.note ? (
                    <p className="text-body-sm text-on-surface-variant">{stop.note}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex flex-col gap-2 border-t border-outline-variant/60 pt-4 sm:flex-row">
            <Button variant="outline" size="sm" className="flex-1">
              Guardar ruta
            </Button>
            <Button size="sm" className="flex-1" icon={<Icon name="share" className="h-4 w-4" />}>
              Compartir
            </Button>
          </div>
        </div>

        <div className="rounded-2xl bg-amber-gold/15 p-4 text-sm text-forest-deep">
          <p className="font-semibold">Consejo</p>
          <p className="mt-1 text-body-sm">
            Revisa el clima y el estado de la ruta antes de salir. Los horarios y precios son estimaciones.
          </p>
        </div>
      </aside>
    </div>
  );
}