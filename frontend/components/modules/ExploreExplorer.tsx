"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/app/Icon";
import { DestinationCard } from "@/components/modules/DestinationCard";
import { CATEGORY_META, type Category, type Destination, type Favorite } from "@/lib/rutivaData";

const categories: Array<{ value: "todas" | Category; label: string }> = [
  { value: "todas", label: "Todas" },
  { value: "cultura", label: "Cultura" },
  { value: "gastronomia", label: "Gastronomía" },
  { value: "playas", label: "Playas" },
  { value: "naturaleza", label: "Naturaleza" },
  // "Motero" retirado de la exploración: es un modo de transporte, no una
  // categoría de destino. Se elige en el planificador DESPUÉS de definir
  // qué lugares visitar.
];

export function ExploreExplorer({
  destinations,
  initialCategory = "todas",
  savedFavorites = {},
}: {
  destinations: Destination[];
  initialCategory?: "todas" | Category;
  savedFavorites?: Record<string, Favorite>;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"todas" | Category>(initialCategory);
  const [sort, setSort] = useState<"recomendadas" | "precio" | "calificacion">(
    "recomendadas",
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const next = destinations.filter((destination) => {
      const matchesCategory = category === "todas" || destination.category === category;
      const matchesQuery =
        !normalized ||
        destination.name.toLowerCase().includes(normalized) ||
        destination.subtitle.toLowerCase().includes(normalized) ||
        destination.location.toLowerCase().includes(normalized) ||
        destination.tags.some((tag) => tag.toLowerCase().includes(normalized));
      return matchesCategory && matchesQuery;
    });

    if (sort === "precio") {
      return [...next].sort(
        (a, b) => parsePrice(a.price) - parsePrice(b.price)
      );
    }
    if (sort === "calificacion") {
      return [...next].sort(
        (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
      );
    }
    return next;
  }, [category, destinations, query, sort]);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-3xl border border-outline-variant/70 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xl">
            <Icon
              name="search"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca por destino, zona o interés"
              className="h-12 w-full rounded-full border border-outline-variant bg-surface-cream pl-12 pr-4 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-tertiary focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Icon name="filter" className="h-5 w-5 shrink-0 text-on-surface-variant" />
            <label className="sr-only" htmlFor="sort">
              Ordenar resultados
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as "recomendadas" | "precio" | "calificacion")
              }
              className="h-11 rounded-full border border-outline-variant bg-white px-4 text-sm font-medium text-on-surface focus:border-tertiary focus:outline-none"
            >
              <option value="recomendadas">Recomendadas</option>
              <option value="precio">Menor precio</option>
              <option value="calificacion">Mejor calificación</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => {
            const active = category === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setCategory(item.value)}
                aria-pressed={active}
                className={`min-h-[40px] shrink-0 rounded-full px-4 text-sm font-semibold transition ${
                  active
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-label-sm text-on-surface-variant">
          {filtered.length} {filtered.length === 1 ? "destino" : "destinos"}
        </p>
        <p className="text-label-sm text-on-surface-variant">
          {category === "todas" ? "Todas las categorías" : CATEGORY_META[category].label}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              savedFavorite={savedFavorites[`/destinos/${destination.slug}`] ?? null}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-10 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-low text-tertiary">
            <Icon name="search" className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-title-md text-on-surface">Sin resultados</h2>
          <p className="mx-auto mt-1 max-w-md text-body-sm text-on-surface-variant">
            Prueba con otra categoría, un lugar cercano o un interés como “caminata” o “atardecer”.
          </p>
        </div>
      )}
    </div>
  );
}

function parsePrice(price: string | null | undefined) {
  if (price === null || price === undefined || price.trim().length === 0) {
    return Number.POSITIVE_INFINITY;
  }
  if (price.toLowerCase().includes("gratis")) return 0;
  const numeric = Number.parseInt(price.replace(/[^0-9]/g, ""), 10);
  return Number.isFinite(numeric) ? numeric : 0;
}