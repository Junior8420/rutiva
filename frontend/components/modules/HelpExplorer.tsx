"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";
import { FAQ_ITEMS, HELP_CATEGORIES, HELP_SUGGESTIONS } from "@/lib/rutivaData";

export function HelpExplorer() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todas");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "Todas" || item.category === activeCategory;
      const haystack = `${item.question} ${item.answer} ${item.category}`.toLowerCase();
      const matchesQuery =
        !normalizedQuery || haystack.includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, normalizedQuery]);

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm">
        <form
          className="flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="relative flex-1">
            <Icon
              name="search"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca una pregunta o tema"
              aria-label="Buscar en la ayuda"
              className="w-full rounded-full border border-outline-variant bg-white py-2.5 pl-9 pr-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-amber-vivid focus:outline-none focus:ring-2 focus:ring-amber-vivid/30"
            />
          </div>
          <Button
            type="submit"
            icon={<Icon name="search" className="h-4 w-4" />}
            className="w-full sm:w-auto"
          >
            Buscar
          </Button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2">
          {HELP_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setQuery(suggestion)}
              className="min-h-11 rounded-full border border-outline-variant bg-white px-3 py-1.5 text-label-sm text-on-surface-variant transition hover:border-amber-vivid hover:text-on-surface"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-headline-md text-on-surface">Categorías</h2>
          {activeCategory !== "Todas" ? (
            <button
              type="button"
              onClick={() => setActiveCategory("Todas")}
              className="text-label-sm font-semibold text-tertiary underline"
            >
              Ver todas
            </button>
          ) : null}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {HELP_CATEGORIES.map((category) => {
            const active = activeCategory === category.name;
            return (
              <button
                key={category.name}
                type="button"
                onClick={() =>
                  setActiveCategory(active ? "Todas" : category.name)
                }
                aria-pressed={active}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-amber-vivid bg-amber-gold/10 shadow-sm"
                    : "border-outline-variant/70 bg-white shadow-sm hover:shadow-md"
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-tertiary">
                  <Icon name={category.icon} className="h-5 w-5" />
                </span>
                <p className="mt-2 text-label-sm font-semibold text-on-surface">
                  {category.name}
                </p>
                <p className="mt-1 text-label-sm text-on-surface-variant">
                  {category.description}
                </p>
                <p className="mt-2 text-label-sm text-on-surface-variant">
                  {category.count} preguntas
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-headline-md text-on-surface">
            Preguntas frecuentes
          </h2>
          <p className="text-label-sm text-on-surface-variant">
            {filteredFaqs.length} de {FAQ_ITEMS.length}
          </p>
        </div>

        {filteredFaqs.length > 0 ? (
          <div className="mt-3 flex flex-col gap-2">
            {filteredFaqs.map((item) => (
              <details
                key={item.question}
                open={item.defaultOpen}
                className="group rounded-2xl border border-outline-variant/70 bg-white p-4 shadow-sm"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-label-sm font-semibold text-on-surface [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Icon
                    name="chevron-down"
                    className="h-4 w-4 shrink-0 text-on-surface-variant transition group-open:rotate-180"
                  />
                </summary>
                <div className="mt-2 flex flex-col gap-2 text-body-sm text-on-surface-variant">
                  <p>{item.answer}</p>
                  {item.actionLabel && item.actionHref ? (
                    <a
                      href={item.actionHref}
                      className="inline-flex w-fit items-center gap-1 text-label-sm font-semibold text-tertiary underline"
                    >
                      {item.actionLabel}
                      <Icon name="arrow-right" className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-outline-variant/70 bg-white p-5 text-center">
            <p className="text-body-sm text-on-surface-variant">
              No encontramos preguntas para ese filtro.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                setQuery("");
                setActiveCategory("Todas");
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}