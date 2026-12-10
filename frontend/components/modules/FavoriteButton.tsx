"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/app/Icon";
import {
  ApiRequestError,
  createFavorite,
  deleteFavorite,
} from "@/lib/api";
import { createClient } from "@/lib/supabase/client";
import type { Favorite, FavoriteType } from "@/lib/rutivaData";

type FavoriteButtonProps = {
  savedFavorite: Favorite | null;
  type: FavoriteType;
  title: string;
  detail: string;
  location: string;
  image: string;
  alt: string;
  meta: string;
  rating?: number | null;
  reviews?: number | null;
  href: string;
  variant?: "icon" | "text";
  className?: string;
};

function buildFavorite(payload: Omit<FavoriteButtonProps, "savedFavorite" | "variant" | "className">): Omit<Favorite, "id"> {
  return {
    type: payload.type,
    title: payload.title,
    detail: payload.detail,
    location: payload.location,
    image: payload.image,
    alt: payload.alt,
    meta: payload.meta,
    ...(payload.rating !== null && payload.rating !== undefined
      ? { rating: payload.rating }
      : {}),
    ...(payload.reviews !== null && payload.reviews !== undefined
      ? { reviews: payload.reviews }
      : {}),
    // El servidor es autoritario del orden temporal.
    addedAt: Date.now(),
    href: payload.href,
  };
}

export function FavoriteButton({
  savedFavorite,
  type,
  title,
  detail,
  location,
  image,
  alt,
  meta,
  rating,
  reviews,
  href,
  variant = "icon",
  className = "",
}: FavoriteButtonProps) {
  const router = useRouter();
  const [favorite, setFavorite] = useState<Favorite | null>(savedFavorite);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleClick() {
    if (pending) {
      return;
    }

    const supabase = createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
      router.push("/auth");
      return;
    }

    setPending(true);
    setMessage(null);

    try {
      if (favorite) {
        await deleteFavorite(favorite.id, session.access_token);
        setFavorite(null);
        setMessage("Quitado de tus favoritos.");
      } else {
        const created = await createFavorite(
          buildFavorite({
            type,
            title,
            detail,
            location,
            image,
            alt,
            meta,
            rating,
            reviews,
            href,
          }),
          session.access_token,
        );
        setFavorite(created);
        setMessage("Guardado en tus favoritos.");
      }
    } catch (error) {
      if (error instanceof ApiRequestError && error.status === 401) {
        router.push("/auth");
      } else {
        setMessage("No se pudo actualizar el favorito. Intenta de nuevo.");
      }
    } finally {
      setPending(false);
    }
  }

  if (variant === "text") {
    return (
      <div>
        <button
          type="button"
          onClick={handleClick}
          disabled={pending}
          aria-pressed={Boolean(favorite)}
          className={`inline-flex min-h-[36px] w-full items-center justify-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-xs font-semibold text-on-surface transition hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-vivid disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
        >
          <Icon
            name="bookmark"
            className={`h-4 w-4 ${favorite ? "fill-amber-vivid text-amber-vivid" : ""}`}
          />
          {pending ? "Procesando…" : favorite ? "Quitar" : "Guardar"}
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {message ?? ""}
        </span>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        aria-label={favorite ? `Quitar ${title} de favoritos` : `Guardar ${title}`}
        aria-pressed={Boolean(favorite)}
        className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-vivid disabled:cursor-wait disabled:opacity-60 ${favorite ? "text-amber-vivid" : "text-on-surface"} ${className}`}
      >
        <Icon
          name="heart"
          className={`h-4 w-4 ${favorite ? "fill-amber-vivid" : ""}`}
        />
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {message ?? ""}
      </span>
    </>
  );
}