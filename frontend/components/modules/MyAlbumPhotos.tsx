"use client";

import { useCallback, useEffect, useState } from "react";
import {
  addAlbumPhoto,
  deleteAlbumPhoto,
  getAlbumPhotos,
  type AlbumPhoto,
} from "@/lib/api";
import { createClient } from "@/lib/supabase/client";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";

/**
 * Fotos propias del usuario en "Mi Álbum". Datos reales guardados en
 * user_album_photos vía POST/DELETE /api/album/photos con JWT.
 */
export function MyAlbumPhotos() {
  const [photos, setPhotos] = useState<AlbumPhoto[] | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [notAuthenticated, setNotAuthenticated] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const load = useCallback(async (token: string) => {
    try {
      const list = await getAlbumPhotos(token);
      setPhotos(list);
      setLoadError("");
    } catch (error) {
      setPhotos([]);
      setLoadError(
        error instanceof Error && error.message.includes("expirado")
          ? "Tu sesión ha expirado. Inicia sesión de nuevo."
          : "No pudimos cargar tus fotos. Revisa tu conexión e intenta de nuevo.",
      );
    }
  }, []);

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isActive) return;
      const token = session?.access_token ?? null;
      setAccessToken(token);
      if (token) {
        void load(token);
      } else {
        setNotAuthenticated(true);
        setPhotos([]);
      }
    });

    return () => {
      isActive = false;
    };
  }, [load]);

  async function handleAdd() {
    if (!accessToken) return;
    const cleanUrl = url.trim();
    const cleanCaption = caption.trim();

    if (!/^https:\/\//i.test(cleanUrl)) {
      setFormError("La URL de la foto debe empezar por https://");
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      const created = await addAlbumPhoto(accessToken, cleanUrl, cleanCaption);
      setPhotos((current) => [created, ...(current ?? [])]);
      setUrl("");
      setCaption("");
      setFormOpen(false);
    } catch {
      setFormError("No se pudo guardar la foto. Intenta de nuevo.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!accessToken) return;
    const deleted = await deleteAlbumPhoto(accessToken, id);
    if (deleted) {
      setPhotos((current) => (current ?? []).filter((photo) => photo.id !== id));
    }
  }

  if (notAuthenticated) {
    return (
      <div
        id="mis-fotos"
        className="rounded-3xl border border-dashed border-outline-variant bg-white p-8 text-center"
      >
        <p className="text-body-md text-on-surface-variant">
          Inicia sesión para crear tu propio álbum con tus fotos.
        </p>
        <div className="mt-4">
          <Button href="/auth?next=/album">Iniciar sesión</Button>
        </div>
      </div>
    );
  }

  return (
    <section
      id="mis-fotos"
      className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-headline-md text-on-surface">Mis fotos</h2>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Tus fotos personales, privadas por defecto.
          </p>
        </div>
        <Button
          icon={<Icon name="plus" className="h-4 w-4" />}
          onClick={() => setFormOpen((current) => !current)}
        >
          Agregar foto
        </Button>
      </div>

      {loadError ? (
        <p className="mt-3 rounded-xl bg-error/10 p-3 text-sm text-error" role="alert">
          {loadError}
        </p>
      ) : null}

      {formOpen ? (
        <form
          className="mt-4 flex flex-col gap-3 rounded-2xl border border-outline-variant bg-surface-cream p-4"
          onSubmit={(event) => {
            event.preventDefault();
            void handleAdd();
          }}
        >
          <div>
            <label
              htmlFor="photo-url"
              className="text-label-sm font-semibold text-on-surface"
            >
              URL de la foto (https)
            </label>
            <input
              id="photo-url"
              type="url"
              inputMode="url"
              required
              placeholder="https://ejemplo.com/mi-foto.jpg"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-outline-variant bg-white px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="photo-caption"
              className="text-label-sm font-semibold text-on-surface"
            >
              Descripción (opcional)
            </label>
            <input
              id="photo-caption"
              type="text"
              maxLength={200}
              placeholder="Ej. Atardecer en Colán"
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              className="mt-1 h-11 w-full rounded-xl border border-outline-variant bg-white px-3 text-sm text-on-surface focus:border-tertiary focus:outline-none"
            />
          </div>
          {formError ? (
            <p className="text-sm font-medium text-error" role="alert">
              {formError}
            </p>
          ) : null}
          <div className="flex gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Guardando…" : "Guardar foto"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormOpen(false);
                setFormError("");
              }}
            >
              Cancelar
            </Button>
          </div>
        </form>
      ) : null}

      {photos === null ? (
        <p className="mt-4 text-body-sm text-on-surface-variant">Cargando tus fotos…</p>
      ) : photos.length === 0 ? (
        <p className="mt-4 text-body-sm text-on-surface-variant">
          Todavía no has agregado fotos. Usa «Agregar foto» para empezar tu
          álbum.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="group relative overflow-hidden rounded-2xl border border-outline-variant"
            >
              {/* URL del usuario: <img> directo (el optimizador solo acepta
                  hosts en remotePatterns). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.url}
                alt={photo.caption || "Foto de tu álbum"}
                className="aspect-square w-full object-cover"
              />
              {photo.caption ? (
                <figcaption className="absolute inset-x-0 bottom-0 bg-forest-deep/85 p-2 text-[11px] leading-4 text-white">
                  {photo.caption}
                </figcaption>
              ) : null}
              <button
                type="button"
                onClick={() => void handleDelete(photo.id)}
                aria-label="Quitar foto"
                className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-on-surface shadow-sm transition hover:bg-white"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
