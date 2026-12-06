"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/app/Icon";
import { BusinessCard } from "@/components/modules/BusinessCard";
import type { Business } from "@/lib/rutivaData";

export function BusinessExplorer({ businesses }: { businesses: Business[] }) {
  const types = Array.from(new Set(businesses.map((business) => business.type)));
  const [query, setQuery] = useState("");
  const [type, setType] = useState("todas");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return businesses.filter((business) => {
      const matchesType = type === "todas" || business.type === type;
      const matchesQuery =
        !normalized ||
        business.name.toLowerCase().includes(normalized) ||
        business.description.toLowerCase().includes(normalized) ||
        business.tags.some((tag) => tag.toLowerCase().includes(normalized));
      return matchesType && matchesQuery;
    });
  }, [businesses, query, type]);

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
              placeholder="Busca empresa, servicio o zona"
              className="h-12 w-full rounded-full border border-outline-variant bg-surface-cream pl-12 pr-4 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-tertiary focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Icon name="filter" className="h-5 w-5 shrink-0 text-on-surface-variant" />
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              aria-label="Filtrar por tipo de negocio"
              className="h-11 rounded-full border border-outline-variant bg-white px-4 text-sm font-medium text-on-surface focus:border-tertiary focus:outline-none"
            >
              <option value="todas">Todos los tipos</option>
              {types.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <p className="text-label-sm text-on-surface-variant">
        {filtered.length} {filtered.length === 1 ? "negocio" : "negocios"}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((business) => (
            <BusinessCard key={business.slug} business={business} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-10 text-center">
          <p className="text-body-md text-on-surface">No encontramos negocios.</p>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Prueba con otro nombre, servicio o categoría.
          </p>
        </div>
      )}
    </div>
  );
}