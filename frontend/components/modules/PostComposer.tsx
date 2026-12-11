"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/app/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { ApiRequestError, createPost } from "@/lib/api";
import { createClient } from "@/lib/supabase/client";

type SessionState = { access_token: string } | null | undefined;

export function PostComposer() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [session, setSession] = useState<SessionState>(undefined);

  useEffect(() => {
    let isActive = true;
    createClient()
      .auth.getSession()
      .then(({ data: { session } }) => {
        if (isActive) {
          setSession(session?.access_token ? { access_token: session.access_token } : null);
        }
      })
      .catch(() => {
        if (isActive) setSession(null);
      });

    return () => {
      isActive = false;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = text.trim();
    if (!clean) return;

    setError("");
    setNotice("");

    if (!session) {
      setError("Inicia sesión para publicar.");
      return;
    }

    setLoading(true);
    try {
      await createPost({ text: clean }, session.access_token);
      setText("");
      setNotice("Publicación creada. Gracias por compartir.");
      router.refresh();
    } catch (err) {
      if (err instanceof ApiRequestError && err.status === 401) {
        setSession(null);
        setError("Tu sesión ha expirado. Inicia sesión para publicar.");
      } else {
        setError(
          err instanceof Error ? err.message : "No se pudo publicar. Intenta de nuevo."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  if (session === null) {
    return (
      <div className="rounded-3xl border border-amber-vivid/40 bg-amber-gold/15 p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
            <Icon name="users" className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-forest-deep">
              Únete a la comunidad
            </p>
            <p className="mt-1 text-sm text-forest-deep/80">
              Inicia sesión para publicar recomendaciones, rutas y experiencias.
              Puedes seguir leyendo lo que comparten los viajeros.
            </p>
            <Link
              href="/auth?next=/comunidad"
              className="mt-3 inline-flex min-h-11 items-center rounded-full bg-forest-deep px-4 text-sm font-semibold text-white transition hover:bg-forest-deep/90"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (session === undefined) {
    return (
      <div className="rounded-3xl border border-outline-variant/70 bg-white p-4 shadow-sm">
        <p className="text-body-sm text-on-surface-variant">Cargando compositor…</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-outline-variant/70 bg-white p-4 shadow-sm">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start gap-3">
          <Avatar name="Tú" tone={0} className="h-11 w-11 shrink-0 text-xs" />
          <div className="min-w-0 flex-1">
            <label htmlFor="post-composer" className="sr-only">
              Escribe una publicación
            </label>
            <textarea
              id="post-composer"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={2}
              maxLength={2000}
              placeholder="¿Qué descubres en Piura?"
              className="w-full resize-none bg-transparent text-body-md leading-6 text-on-surface placeholder:text-on-surface-variant focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 pt-3">
              <div className="flex items-center gap-1 text-label-sm text-on-surface-variant">
                <Icon name="send" className="h-4 w-4" />
                Comparte una experiencia o un consejo de viaje.
              </div>
              <button
                type="submit"
                disabled={loading || !text.trim()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-amber-vivid px-4 text-sm font-semibold text-forest-deep transition hover:bg-amber-gold disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="send" className="h-4 w-4" />
                {loading ? "Publicando…" : "Publicar"}
              </button>
            </div>
            {error ? (
              <p role="alert" className="mt-2 text-label-sm text-error">
                {error}
              </p>
            ) : null}
            {notice ? (
              <p role="status" className="mt-2 text-label-sm text-tertiary">
                {notice}
              </p>
            ) : null}
          </div>
        </div>
      </form>
    </div>
  );
}