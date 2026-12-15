"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/app/Icon";

export type SearchItem = {
  slug: string;
  name: string;
  category: string;
};

type HeroSearchProps = {
  items: SearchItem[];
};

/**
 * Buscador del hero con autocompletado: sugiere destinos mientras escribes
 * (Enter abre los resultados completos en /explorar).
 */
export function HeroSearch({ items }: HeroSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const blurTimer = useRef<number | null>(null);

  const suggestions = useMemo(() => {
    const clean = query
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    if (clean.length < 2) return [];
    return items
      .filter((item) =>
        item.name
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .includes(clean),
      )
      .slice(0, 6);
  }, [items, query]);

  function go(slug: string) {
    setOpen(false);
    setQuery("");
    router.push(`/destinos/${slug}`);
  }

  return (
    <div className="relative max-w-lg">
      <form
        action="/explorar"
        method="get"
        role="search"
        className="flex items-center gap-2 rounded-full border border-outline-variant bg-white p-1.5 pl-4 shadow-md"
        onSubmit={() => setOpen(false)}
      >
        <Icon
          name="search"
          className="h-5 w-5 shrink-0 text-on-surface-variant"
        />
        <label htmlFor="hero-search" className="sr-only">
          Buscar destinos, restaurantes, rutas
        </label>
        <input
          id="hero-search"
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Buscar destinos, restaurantes, rutas..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            blurTimer.current = window.setTimeout(() => setOpen(false), 150);
          }}
          className="min-w-0 flex-1 border-0 bg-transparent text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0"
        />
        <button
          type="submit"
          aria-label="Buscar"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tertiary text-on-tertiary hover:opacity-90"
        >
          <Icon name="search" className="h-5 w-5" />
        </button>
      </form>

      {open && suggestions.length > 0 ? (
        <ul
          role="listbox"
          aria-label="Sugerencias de destinos"
          className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-lg"
          onMouseDown={() => {
            if (blurTimer.current) {
              window.clearTimeout(blurTimer.current);
            }
          }}
        >
          {suggestions.map((item) => (
            <li key={item.slug} role="option" aria-selected={false}>
              <button
                type="button"
                onClick={() => go(item.slug)}
                className="flex min-h-[44px] w-full items-center gap-2 px-4 py-2 text-left text-body-sm text-on-surface transition hover:bg-surface-container-low"
              >
                <Icon name="pin" className="h-4 w-4 shrink-0 text-tertiary" />
                <span className="font-medium">{item.name}</span>
                <span className="ml-auto text-label-sm capitalize text-on-surface-variant">
                  {item.category}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
