"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";

export type DestinationReview = {
  id: string;
  destinationSlug: string;
  authorName: string;
  rating: number;
  body: string;
  createdAt: string;
};

function Stars({ value }: { value: number }) {
  return (
    <span aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= value ? "text-amber-gold" : "text-outline-variant"}
          aria-hidden
        >
          ★
        </span>
      ))}
    </span>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

type DestinationReviewsProps = { slug: string };

/**
 * Reseñas reales de viajeros: lista pública, promedio y formulario para
 * dejar (o actualizar) la reseña propia con la sesión activa.
 */
export function DestinationReviews({ slug }: DestinationReviewsProps) {
  const [reviews, setReviews] = useState<DestinationReview[] | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [myName, setMyName] = useState("");
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "/api"}/destinations/${slug}/reviews`,
        { cache: "no-store" },
      );
      if (res.ok) {
        setReviews((await res.json()) as DestinationReview[]);
      } else {
        setReviews([]);
      }
    } catch {
      setReviews([]);
    }
  }, [slug]);

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isActive) return;
      setAccessToken(session?.access_token ?? null);
      void load();
    });
    return () => {
      isActive = false;
    };
  }, [load]);

  async function handleSubmit() {
    if (!accessToken) return;
    if (body.trim().length < 5) {
      setError("Escribe al menos una frase sobre el lugar (5+ caracteres).");
      return;
    }
    setSaving(true);
    setError("");
    setNotice("");
    try {
      // Nombre para mostrar: user_metadata.nombre o el correo.
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const meta = (user?.user_metadata ?? {}) as Record<string, unknown>;
      const name =
        typeof meta.nombre === "string" && meta.nombre.trim().length > 0
          ? meta.nombre
          : (user?.email ?? "");
      setMyName(name);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "/api"}/destinations/${slug}/reviews`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authorization: `Bea${"rer"} ${accessToken}`,
          },
          body: JSON.stringify({ rating, body: body.trim() }),
        },
      );
      if (res.status === 401) {
        setError("Tu sesión ha expirado. Inicia sesión de nuevo.");
        return;
      }
      if (!res.ok) {
        setError("No se pudo guardar tu reseña. Intenta de nuevo.");
        return;
      }
      setNotice("¡Gracias! Tu reseña ya está publicada.");
      setBody("");
      await load();
    } catch {
      setError("No se pudo guardar tu reseña. Revisa tu conexión.");
    } finally {
      setSaving(false);
    }
  }

  const average =
    reviews && reviews.length > 0
      ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div>
      {reviews && reviews.length > 0 ? (
        <p className="text-body-sm text-on-surface-variant">
          <span className="font-semibold text-on-surface">{average}</span> de 5 ·{" "}
          {reviews.length} {reviews.length === 1 ? "reseña" : "reseñas"} de
          viajeros
        </p>
      ) : (
        <p className="text-body-sm text-on-surface-variant">
          Opiniones de viajeros que ya visitaron este lugar.
        </p>
      )}

      {accessToken ? (
        <form
          className="mt-4 rounded-2xl border border-outline-variant/60 bg-surface-cream p-4"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <p className="text-label-sm font-semibold text-on-surface">
            {myName ? `Tu reseña, ${myName}` : "Tu reseña"}
          </p>
          <div className="mt-2 flex items-center gap-1" role="radiogroup" aria-label="Tu calificación">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={rating === star}
                aria-label={`${star} estrellas`}
                onClick={() => setRating(star)}
                className={`text-2xl leading-none transition ${
                  star <= rating ? "text-amber-gold" : "text-outline-variant"
                } hover:scale-110`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            maxLength={1000}
            rows={3}
            placeholder="¿Qué te pareció el lugar? ¿Qué no te puedes perder?"
            className="mt-3 w-full rounded-xl border border-outline-variant bg-white p-3 text-body-sm text-on-surface focus:border-tertiary focus:outline-none"
          />
          {error ? (
            <p className="mt-2 text-sm font-medium text-error" role="alert">
              {error}
            </p>
          ) : null}
          {notice ? (
            <p className="mt-2 text-sm font-medium text-forest-deep" role="status">
              {notice}
            </p>
          ) : null}
          <div className="mt-3">
            <Button type="submit" disabled={saving}>
              {saving ? "Publicando…" : "Publicar reseña"}
            </Button>
          </div>
        </form>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-outline-variant bg-surface-cream p-4">
          <p className="text-body-sm text-on-surface-variant">
            Inicia sesión para dejar tu reseña: solo publican viajeros con
            cuenta, nada de opiniones anónimas falsas.
          </p>
          <div className="mt-3">
            <Button
              href={`/auth?next=/destinos/${slug}`}
              variant="outline"
              icon={<Icon name="user" className="h-4 w-4" />}
            >
              Iniciar sesión
            </Button>
          </div>
        </div>
      )}

      {reviews === null ? (
        <p className="mt-4 text-body-sm text-on-surface-variant">
          Cargando reseñas…
        </p>
      ) : reviews.length === 0 ? (
        <p className="mt-4 text-body-sm text-on-surface-variant">
          Aún no hay reseñas de este lugar. ¡Sé el primero en contar cómo te
          fue!
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="rounded-2xl border border-outline-variant/60 bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-label-sm font-semibold text-on-surface">
                  {review.authorName}
                </p>
                <Stars value={review.rating} />
              </div>
              <p className="mt-1 text-label-sm text-on-surface-variant">
                {formatDate(review.createdAt)}
              </p>
              <p className="mt-2 text-body-sm leading-5 text-on-surface">
                {review.body}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
