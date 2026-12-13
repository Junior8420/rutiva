"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Rating } from "@/components/ui/Rating";
import { ApiRequestError, createFavorite, deleteFavorite } from "@/lib/api";
import {
  GooglePlacesMap,
} from "@/components/modules/GooglePlacesMap";
import {
  colorForCategory,
  type MapPlace,
} from "@/lib/mapData";
import {
  ROUTE_BUDGET_OPTIONS,
  ROUTE_DURATION_OPTIONS,
  ROUTE_INTERESTS,
  ROUTE_MODE_OPTIONS,
  ROUTE_CATEGORY_META,
  type Favorite,
  type Route,
  type RouteDetail,
} from "@/lib/rutivaData";

function formatCost(value: number) {
  return value === 0 ? "Gratis" : `S/ ${value}`;
}

/** Clave para emparejar paradas con lugares geolocados. */
function normalizeName(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

type RouteExplorerProps = {
  routes: Route[];
  routeDetails: Record<string, RouteDetail | null>;
  favoriteBySlug: Record<string, Favorite>;
  accessToken?: string;
  /** nombre normalizado -> coordenadas reales, para marcar la ruta en el mapa */
  coordsByName?: Record<string, { lat: number; lng: number }>;
  apiKey?: string;
};

export function RouteExplorer({
  routes,
  routeDetails,
  favoriteBySlug: initialFavoriteBySlug,
  accessToken,
  coordsByName = {},
  apiKey,
}: RouteExplorerProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("Todos");
  const [duration, setDuration] = useState("Todas");
  const [budget, setBudget] = useState("Todos");
  const [interest, setInterest] = useState("Todos");
  const [activeSlug, setActiveSlug] = useState(
    routes.find((route) => route.featured)?.slug ?? routes[0]?.slug ?? ""
  );
  const [favoriteBySlug, setFavoriteBySlug] =
    useState<Record<string, Favorite>>(initialFavoriteBySlug);
  const [copied, setCopied] = useState(false);

  const filteredRoutes = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return routes.filter((route) => {
      const matchesQuery =
        !normalized ||
        route.name.toLowerCase().includes(normalized) ||
        route.description.toLowerCase().includes(normalized) ||
        route.tags.some((tag) => tag.toLowerCase().includes(normalized));
      const matchesMode = mode === "Todos" || route.mode === mode;
      const matchesDuration =
        duration === "Todas" || route.durationBucket === duration;
      const matchesBudget =
        budget === "Todos" ||
        (budget === "Gratis"
          ? route.priceValue === 0
          : route.priceValue > 0 &&
            route.priceValue <= (budget === "S/ 1–50" ? 50 : 150));
      const matchesInterest =
        interest === "Todos" ||
        route.tags.some((tag) => tag === interest);

      return (
        matchesQuery &&
        matchesMode &&
        matchesDuration &&
        matchesBudget &&
        matchesInterest
      );
    });
  }, [budget, query, duration, interest, mode, routes]);

  const activeRoute =
    filteredRoutes.find((route) => route.slug === activeSlug) ??
    filteredRoutes[0] ??
    null;
  const activeDetail = activeRoute
    ? routeDetails[activeRoute.slug] ?? null
    : null;
  const activeCategory = activeRoute
    ? ROUTE_CATEGORY_META[activeRoute.category]
    : null;

  // Paradas de la ruta activa con coordenadas reales, en orden: se marcan
  // numeradas y unidas por linea en el mapa de Google.
  const routePlaces = useMemo<MapPlace[]>(() => {
    if (!activeDetail?.stops?.length) return [];
    const places: MapPlace[] = [];
    for (const stop of activeDetail.stops) {
      const coords = coordsByName[normalizeName(stop.name)];
      if (coords) {
        places.push({
          key: `stop-${stop.name}-${places.length}`,
          name: stop.name,
          lat: coords.lat,
          lng: coords.lng,
          color: colorForCategory(activeRoute?.category ?? "cultura"),
          subtitle: stop.time,
        });
      }
    }
    return places;
  }, [activeDetail, coordsByName, activeRoute]);

  async function toggleSaved(slug: string) {
    if (!accessToken) {
      router.push("/auth");
      return;
    }

    const route = routes.find((item) => item.slug === slug);
    if (!route) {
      return;
    }

    const existingFavorite = favoriteBySlug[slug];

    if (existingFavorite) {
      try {
        const deleted = await deleteFavorite(existingFavorite.id, accessToken);
        if (!deleted) {
          return;
        }

        setFavoriteBySlug((current) => {
          const next = { ...current };
          delete next[slug];
          return next;
        });
      } catch (error) {
        if (error instanceof ApiRequestError && error.status === 401) {
          router.push("/auth");
        }
        return;
      }

      return;
    }

    try {
      const favorite = await createFavorite(
        {
          type: "ruta",
          title: route.name,
          detail: `${route.duration} · ${route.mode}`,
          location: route.mode,
          image: route.image,
          alt: route.alt,
          meta: `${route.rating} · ${route.reviews} · ${route.price}`,
          rating: route.rating,
          reviews: route.reviews,
          // eslint-disable-next-line react-hooks/purity
          addedAt: Date.now(),
          href: `/rutas?destino=${route.slug}`,
        },
        accessToken,
      );

      setFavoriteBySlug((current) => ({
        ...current,
        [slug]: favorite,
      }));
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 401) {
        router.push("/auth");
      }
    }
  }

  function selectRoute(slug: string) {
    setActiveSlug(slug);
    window.setTimeout(() => {
      document.getElementById("ruta-destino")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 0);
  }

  async function shareRoute() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Paso 1: definir qué visitar (búsqueda, duración, presupuesto, interés).
          El transporte (paso 2) va al final: se elige después de los destinos. */}
      <div className="rounded-3xl border border-outline-variant/70 bg-white p-4 shadow-sm sm:p-5">
        <p className="text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
          Paso 1 · Elige qué visitar
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_160px_180px]">
          <div className="relative">
            <Icon
              name="search"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-on-surface-variant"
            />
            <label htmlFor="route-search" className="sr-only">
              Buscar rutas
            </label>
            <input
              id="route-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca una ruta, un lugar o un interés"
              className="h-12 w-full rounded-full border border-outline-variant bg-surface-cream pl-12 pr-4 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-tertiary focus:outline-none"
            />
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">
              Duración
            </span>
            <select
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              className="min-h-[44px] w-full rounded-full border border-outline-variant bg-white px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            >
              {ROUTE_DURATION_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-semibold text-on-surface-variant">
              Presupuesto
            </span>
            <select
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
              className="min-h-[44px] w-full rounded-full border border-outline-variant bg-white px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            >
              {ROUTE_BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInterest("Todos")}
            aria-pressed={interest === "Todos"}
            className={`min-h-[36px] rounded-full border px-3 text-xs font-semibold transition ${
              interest === "Todos"
                ? "border-primary bg-primary text-on-primary"
                : "border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            Todos los intereses
          </button>
          {ROUTE_INTERESTS.map((item) => {
            const active = interest === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setInterest(item)}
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

        {/* Paso 2: el transporte se elige después de definir los lugares. */}
        <div className="mt-4 rounded-2xl bg-surface-cream p-4">
          <p className="text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant">
            Paso 2 · Elige cómo moverte
          </p>
          <p className="mt-1 text-label-sm text-on-surface-variant">
            Con los lugares ya definidos, selecciona el transporte de tu ruta.
          </p>
          <label className="mt-2 flex max-w-xs flex-col gap-1">
            <span className="sr-only">Transporte</span>
            <select
              value={mode}
              onChange={(event) => setMode(event.target.value)}
              className="min-h-[44px] w-full rounded-full border border-outline-variant bg-white px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            >
              {ROUTE_MODE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-label-sm text-on-surface-variant">
              {filteredRoutes.length}{" "}
              {filteredRoutes.length === 1 ? "ruta" : "rutas"}{" "}
              {filteredRoutes.length === 1 ? "encontrada" : "encontradas"}
            </p>
            <p className="text-label-sm text-on-surface-variant">
              Precios y tiempos son estimaciones
            </p>
          </div>

          {filteredRoutes.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {filteredRoutes.map((route) => {
                const category = ROUTE_CATEGORY_META[route.category];
                const saved = Boolean(favoriteBySlug[route.slug]);

                return (
                  <article
                    key={route.slug}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={route.image}
                        alt={route.alt}
                        fill
                        sizes="(min-width:1280px) 45vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                      <span
                        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-label-sm font-semibold ${category.className}`}
                      >
                        {category.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSaved(route.slug)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Quitar ${route.name} de favoritos`
                            : `Guardar ${route.name} en favoritos`
                        }
                        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-on-surface shadow-sm transition hover:bg-white"
                      >
                        <Icon
                          name="heart"
                          className={`h-5 w-5 ${
                            saved ? "fill-amber-vivid text-amber-vivid" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-title-md text-on-surface">
                          {route.name}
                        </h3>
                        <Rating
                          value={route.rating}
                          reviews={route.reviews}
                        />
                      </div>
                      <p className="text-body-sm text-on-surface-variant">
                        {route.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-label-sm text-on-surface-variant">
                        <span className="inline-flex items-center gap-1">
                          <Icon name="route" className="h-4 w-4" />
                          {route.mode}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Icon name="clock" className="h-4 w-4" />
                          {route.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Icon name="wallet" className="h-4 w-4" />
                          {route.price}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Icon name="pin" className="h-4 w-4" />
                          {route.stops} paradas
                        </span>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-outline-variant/60 pt-3">
                        <span className="text-label-sm text-on-surface-variant">
                          {route.tags.slice(0, 2).join(" · ")}
                        </span>
                        <button
                          type="button"
                          onClick={() => selectRoute(route.slug)}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-label-sm font-semibold text-tertiary hover:underline"
                        >
                          Ver ruta
                          <Icon name="arrow-right" className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-10 text-center">
              <p className="text-body-md text-on-surface">
                No encontramos rutas con esos filtros.
              </p>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Prueba con otro transporte, un presupuesto más amplio o quita un
                interés.
              </p>
              <Button
                className="mt-4"
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setMode("Todos");
                  setDuration("Todas");
                  setBudget("Todos");
                  setInterest("Todos");
                }}
              >
                Limpiar filtros
              </Button>
            </div>
          )}

          <div className="rounded-2xl bg-amber-gold/15 p-4 text-sm text-forest-deep">
            <p className="font-semibold">Antes de salir</p>
            <p className="mt-1 text-body-sm">
              Los precios y tiempos son estimaciones. Revisa el clima, el estado
              de la ruta y los horarios de los talleres o operadores antes de
              confirmar.
            </p>
          </div>
        </div>

        <aside
          id="ruta-destino"
          className="flex flex-col gap-4 lg:col-span-3"
        >
          {activeRoute && activeDetail && activeCategory ? (
            <div className="overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm lg:sticky lg:top-20">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={activeRoute.image}
                  alt={activeRoute.alt}
                  fill
                  sizes="(min-width:1280px) 300px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/35 to-transparent" />
                <div className="absolute left-3 top-3">
                  <Badge
                    variant="amber"
                    className="bg-white/95 text-amber-vivid"
                  >
                    Ruta destacada
                  </Badge>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-label-sm text-on-primary-container">
                    {activeRoute.mode} · {activeRoute.duration}
                  </p>
                  <h2 className="mt-1 font-display text-2xl leading-tight">
                    {activeRoute.name}
                  </h2>
                  <Rating
                    value={activeRoute.rating}
                    reviews={activeRoute.reviews}
                    className="text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 p-4">
                <p className="text-body-sm text-on-surface-variant">
                  {activeRoute.description}
                </p>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-title-md text-on-surface">
                      Itinerario
                    </h3>
                    <Badge>{activeRoute.stops} paradas</Badge>
                  </div>
                  <ol className="mt-3 flex flex-col gap-2">
                    {activeDetail.stops.map((stop, index) => (
                      <li key={`${stop.time}-${stop.name}`} className="flex gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tertiary-container text-label-sm font-semibold text-on-tertiary-container">
                          {index + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-label-sm font-semibold text-on-surface">
                              {stop.name}
                            </p>
                            <span className="text-label-sm text-on-surface-variant">
                              {stop.time}
                            </span>
                          </div>
                          {stop.note ? (
                            <p className="text-label-sm text-on-surface-variant">
                              {stop.note}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* La ruta marcada en el mapa: paradas numeradas unidas por
                    linea, con coordenadas reales geocodificadas. */}
                {routePlaces.length >= 1 ? (
                  <div>
                    <h3 className="text-title-md text-on-surface">
                      Tu ruta en el mapa
                    </h3>
                    <p className="mt-1 text-body-sm text-on-surface-variant">
                      Tus {routePlaces.length} paradas en orden, listas para
                      navegar.
                    </p>
                    <div className="mt-3">
                      <GooglePlacesMap
                        places={routePlaces}
                        route={routePlaces}
                        apiKey={apiKey}
                        height="380px"
                      />
                    </div>
                  </div>
                ) : null}

                <div className="rounded-2xl bg-surface-container-low p-3">
                  <div className="flex items-center justify-between gap-2 text-label-sm">
                    <span>Transporte</span>
                    <span>{formatCost(activeDetail.cost.transport)}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-label-sm">
                    <span>Guía</span>
                    <span>{formatCost(activeDetail.cost.guide)}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-label-sm">
                    <span>Almuerzo</span>
                    <span>{formatCost(activeDetail.cost.lunch)}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-outline-variant/70 pt-2 text-sm font-semibold">
                    <span>Total estimado</span>
                    <span>{formatCost(activeDetail.cost.total)}</span>
                  </div>
                </div>

                <Badge variant="green">
                  <Icon name="check" className="h-3.5 w-3.5" />
                  Estimado
                </Badge>

                <div className="flex flex-col gap-2">
                  <Button
                    type="button"
                    variant={favoriteBySlug[activeRoute.slug] ? "outline" : "primary"}
                    className="w-full"
                    icon={
                      <Icon
                        name="heart"
                        className={`h-4 w-4 ${
                          favoriteBySlug[activeRoute.slug]
                            ? "fill-amber-vivid text-amber-vivid"
                            : ""
                        }`}
                      />
                    }
                    onClick={() => toggleSaved(activeRoute.slug)}
                  >
                    {favoriteBySlug[activeRoute.slug]
                      ? "Quitar de favoritos"
                      : "Guardar en favoritos"}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    icon={<Icon name="share" className="h-4 w-4" />}
                    onClick={() => shareRoute()}
                  >
                    {copied ? "Enlace copiado" : "Compartir ruta"}
                  </Button>
                </div>

                <ul className="flex flex-col gap-1 text-label-sm text-on-surface-variant">
                  {activeDetail.notes.map((note) => (
                    <li key={note}>· {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-6 text-center">
              <Icon
                name="route"
                className="mx-auto h-8 w-8 text-on-surface-variant"
              />
              <p className="mt-3 text-body-sm text-on-surface-variant">
                Ajusta los filtros para ver un itinerario.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}