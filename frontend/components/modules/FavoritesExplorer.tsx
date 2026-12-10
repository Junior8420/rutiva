"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon, type IconName } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Rating } from "@/components/ui/Rating";
import { StatCard } from "@/components/ui/StatCard";
import {
  ApiRequestError,
  createFavorite,
  deleteFavorite,
  getFavorites,
} from "@/lib/api";
import { createClient } from "@/lib/supabase/client";
import { type Favorite, type FavoriteType } from "@/lib/rutivaData";

const TYPE_META: Record<
  FavoriteType,
  { label: string; icon: IconName; className: string }
> = {
  destino: {
    label: "Destino",
    icon: "pin",
    className: "bg-amber-vivid text-forest-deep",
  },
  ruta: {
    label: "Ruta",
    icon: "route",
    className: "bg-emerald-vivid text-on-primary",
  },
  negocio: {
    label: "Negocio",
    icon: "store",
    className: "bg-sky-accent text-forest-deep",
  },
  album: {
    label: "Álbum",
    icon: "album",
    className: "bg-purple-accent text-on-primary",
  },
};

const FILTERS: Array<{ id: "todos" | FavoriteType; label: string }> = [
  { id: "todos", label: "Todos" },
  { id: "destino", label: "Destinos" },
  { id: "ruta", label: "Rutas" },
  { id: "negocio", label: "Negocios" },
  { id: "album", label: "Álbumes" },
];

const SORT_OPTIONS = [
  { id: "recientes", label: "Recientes" },
  { id: "nombre", label: "Nombre" },
  { id: "valoracion", label: "Valoración" },
] as const;

type SortOption = (typeof SORT_OPTIONS)[number]["id"];

const SESSION_EXPIRED_MESSAGE =
  "Tu sesión ha expirado. Inicia sesión para continuar.";

export function FavoritesExplorer() {
  const [filter, setFilter] = useState<"todos" | FavoriteType>("todos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("recientes");
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastRemoved, setLastRemoved] = useState<Favorite | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();

    async function loadFavorites() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.access_token) {
        if (isActive) {
          setIsLoading(false);
          setAccessToken(null);
          setHasSession(false);
        }
        return;
      }

      if (isActive) {
        setIsLoading(true);
        setError(null);
        setHasSession(true);
      }

      try {
        const data = await getFavorites(session.access_token);
        if (isActive) {
          setAccessToken(session.access_token);
          setFavorites(data);
        }
      } catch (error) {
        if (isActive) {
          if (error instanceof ApiRequestError && error.status === 401) {
            setAccessToken(null);
            setHasSession(false);
            setError(SESSION_EXPIRED_MESSAGE);
          } else {
            setError("No pudimos cargar tus favoritos.");
          }
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadFavorites();

    return () => {
      isActive = false;
    };
  }, []);

  const savedFavorites = useMemo(
    () => favorites,
    [favorites],
  );

  const visibleFavorites = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = savedFavorites.filter((favorite) => {
      const matchesFilter =
        filter === "todos" || favorite.type === filter;
      const matchesQuery =
        !normalized ||
        favorite.title.toLowerCase().includes(normalized) ||
        favorite.detail.toLowerCase().includes(normalized) ||
        favorite.location.toLowerCase().includes(normalized) ||
        favorite.meta.toLowerCase().includes(normalized);
      return matchesFilter && matchesQuery;
    });

    return filtered.sort((a, b) => {
      if (sort === "nombre") {
        return a.title.localeCompare(b.title);
      }
      if (sort === "valoracion") {
        return (b.rating ?? 0) - (a.rating ?? 0);
      }
      return b.addedAt - a.addedAt;
    });
  }, [filter, query, savedFavorites, sort]);

  const counts = useMemo(() => {
    return {
      todos: savedFavorites.length,
      destino: savedFavorites.filter((favorite) => favorite.type === "destino").length,
      ruta: savedFavorites.filter((favorite) => favorite.type === "ruta").length,
      negocio: savedFavorites.filter((favorite) => favorite.type === "negocio").length,
      album: savedFavorites.filter((favorite) => favorite.type === "album").length,
    };
  }, [savedFavorites]);

  async function removeFavorite(favorite: Favorite) {
    if (!accessToken) {
      setError(SESSION_EXPIRED_MESSAGE);
      return;
    }

    try {
      const success = await deleteFavorite(favorite.id, accessToken);
      if (!success) {
        setError("No se pudo eliminar el favorito.");
        return;
      }

      setFavorites((current) =>
        current.filter((item) => item.id !== favorite.id)
      );
      setLastRemoved(favorite);
      setError(null);
    } catch (error) {
      setError(
        error instanceof ApiRequestError && error.status === 401
          ? SESSION_EXPIRED_MESSAGE
          : "No se pudo eliminar el favorito."
      );
    }
  }

  async function undoRemove() {
    if (!lastRemoved || !accessToken) {
      return;
    }

    const payload: Omit<Favorite, "id"> = {
      type: lastRemoved.type,
      title: lastRemoved.title,
      detail: lastRemoved.detail,
      location: lastRemoved.location,
      image: lastRemoved.image,
      alt: lastRemoved.alt,
      meta: lastRemoved.meta,
      rating: lastRemoved.rating,
      reviews: lastRemoved.reviews,
      addedAt: lastRemoved.addedAt,
      href: lastRemoved.href,
    };

    try {
      const restored = await createFavorite(payload, accessToken);
      setFavorites((current) => [...current, restored]);
      setLastRemoved(null);
      setError(null);
    } catch (error) {
      setError(
        error instanceof ApiRequestError && error.status === 401
          ? SESSION_EXPIRED_MESSAGE
          : "No se pudo restaurar el favorito."
      );
    }
  }

  async function shareFavorite(favorite: Favorite) {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${favorite.href}`,
      );
      setCopiedId(favorite.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  }

  const categoryCount = new Set(savedFavorites.map((favorite) => favorite.type)).size;

  if (isLoading && !hasSession) {
    return (
      <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-10 text-center shadow-sm">
        <p className="text-body-sm text-on-surface-variant">
          Cargando tus favoritos…
        </p>
      </div>
    );
  }

  if (!isLoading && !hasSession) {
    return (
      <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-10 text-center shadow-sm">
        <Icon
          name="heart"
          className="mx-auto h-10 w-10 text-on-surface-variant"
        />
        <h2 className="mt-3 text-headline-md text-on-surface">
          Inicia sesión para ver tus favoritos
        </h2>
        <p className="mx-auto mt-1 max-w-md text-body-sm text-on-surface-variant">
          Tus favoritos son privados y se guardan en tu cuenta. Inicia sesión
          para verlos o crea una cuenta para empezar a guardar destinos, rutas
          y negocios.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Button href="/auth">Iniciar sesión</Button>
          <Button variant="outline" href="/explorar">
            Explorar destinos
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          label="Guardados"
          value={String(savedFavorites.length)}
          icon="heart"
          hint="Destinos, rutas, negocios y álbumes"
        />
        <StatCard
          label="Categorías"
          value={String(categoryCount)}
          icon="grid"
          hint="Tipos de contenido guardados"
        />
        <StatCard
          label="Vías para organizar"
          value="3"
          icon="bookmark"
          hint="Por tipo, tema o recorrido"
        />
      </div>

      <div className="rounded-3xl border border-outline-variant/70 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xl">
            <Icon
              name="search"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-on-surface-variant"
            />
            <label htmlFor="favorite-search" className="sr-only">
              Buscar en favoritos
            </label>
            <input
              id="favorite-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca en tus favoritos"
              className="h-12 w-full rounded-full border border-outline-variant bg-surface-cream pl-12 pr-4 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-tertiary focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Icon
              name="filter"
              className="h-5 w-5 shrink-0 text-on-surface-variant"
            />
            <label className="sr-only" htmlFor="favorite-sort">
              Ordenar favoritos
            </label>
            <select
              id="favorite-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="h-11 rounded-full border border-outline-variant bg-white px-4 text-sm font-medium text-on-surface focus:border-tertiary focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            const count =
              item.id === "todos"
                ? counts.todos
                : counts[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition ${
                  active
                    ? "border-primary bg-primary text-on-primary"
                    : "border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                {item.label}
                <span
                  className={`rounded-full px-1.5 text-xs ${
                    active
                      ? "bg-white/20 text-on-primary"
                      : "bg-surface-container-low text-on-surface-variant"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {lastRemoved ? (
        <div className="flex flex-col gap-2 rounded-2xl border border-outline-variant/70 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body-sm text-on-surface">
            “{lastRemoved.title}” se eliminó de tus favoritos.
          </p>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" onClick={undoRemove}>
              Deshacer
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLastRemoved(null)}
            >
              Descartar
            </Button>
          </div>
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-amber-vivid/40 bg-amber-gold/10 p-3 text-label-sm text-forest-deep">
          {error}
        </div>
      ) : null}

      {!isLoading && visibleFavorites.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleFavorites.map((favorite) => {
            const typeMeta = TYPE_META[favorite.type];

            return (
              <article
                key={favorite.id}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={favorite.image}
                    alt={favorite.alt}
                    fill
                    sizes="(min-width:1280px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-label-sm font-semibold ${typeMeta.className}`}
                  >
                    {typeMeta.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFavorite(favorite)}
                    aria-label={`Quitar ${favorite.title} de favoritos`}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-on-surface shadow-sm transition hover:bg-white"
                  >
                    <Icon name="heart" className="h-5 w-5 fill-amber-vivid text-amber-vivid" />
                  </button>
                </div>

                <div className="flex flex-1 flex-col gap-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={favorite.href}
                      className="text-title-md text-on-surface hover:underline"
                    >
                      {favorite.title}
                    </Link>
                    {favorite.rating !== undefined ? (
                      <Rating
                        value={favorite.rating}
                        reviews={favorite.reviews}
                      />
                    ) : (
                      <Badge variant="default">Guardado</Badge>
                    )}
                  </div>
                  <p className="text-body-sm text-on-surface-variant">
                    {favorite.detail}
                  </p>
                  <p className="inline-flex items-start gap-1 text-label-sm text-on-surface-variant">
                    <Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {favorite.location}
                  </p>
                  <p className="text-label-sm text-on-surface-variant">
                    {favorite.meta}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-outline-variant/60 pt-3">
                    <Link
                      href={favorite.href}
                      className="inline-flex items-center gap-1 text-label-sm font-semibold text-tertiary hover:underline"
                    >
                      Abrir
                      <Icon name="arrow-right" className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => shareFavorite(favorite)}
                      className="inline-flex min-h-[44px] items-center gap-1 text-label-sm font-semibold text-on-surface-variant hover:text-tertiary"
                    >
                      <Icon name="share" className="h-4 w-4" />
                      {copiedId === favorite.id ? "Copiado" : "Compartir"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-outline-variant bg-white p-10 text-center">
          <Icon
            name="heart"
            className="mx-auto h-10 w-10 text-on-surface-variant"
          />
          <p className="mt-3 text-body-md text-on-surface">
            Tus favoritos aparecerán aquí
          </p>
          <p className="mx-auto mt-1 max-w-md text-body-sm text-on-surface-variant">
            Explora destinos, rutas o negocios y guarda lo que te inspire.
            Puedes organizarlos por tipo o buscarlos cuando quieras.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button href="/explorar">Explorar destinos</Button>
            <Button variant="outline" href="/rutas">
              Ver rutas
            </Button>
          </div>
        </div>
      )}

      <div className="rounded-3xl bg-primary p-5 text-on-primary sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-label-sm uppercase tracking-wider text-on-primary-container">
              Tu lista
            </p>
            <h2 className="mt-1 font-display text-2xl leading-tight text-white">
              Tu lista tiene {savedFavorites.length} guardados.
            </h2>
            <p className="mt-1 text-body-sm text-on-primary-container">
              Qué hacer ahora para ordenarla y descubrir más lugares.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button href="/rutas" icon={<Icon name="route" className="h-4 w-4" />}>
              Añadir una ruta
            </Button>
            <Button
              href="/explorar"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              Explorar destinos
            </Button>
          </div>
        </div>
        </div>
    </div>
  );
}