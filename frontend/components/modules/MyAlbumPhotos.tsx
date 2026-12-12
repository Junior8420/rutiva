"use client";

import { useCallback, useEffect, useState } from "react";
import {
  addAlbumPhoto,
  deleteAlbumPhoto,
  getAlbumPhotos,
  type AlbumPhoto,
} from "@/lib/api";
import { uploadUserImage } from "@/lib/uploadImage";
import { createClient } from "@/lib/supabase/client";
import { Icon } from "@/components/app/Icon";
import { Button } from "@/components/ui/Button";

/**
 * Fotos propias del usuario en "Mi Álbum". Datos reales guardados en
 * user_album_photos vía POST/DELETE /api/album/photos con JWT.
 */
export function MyAlbumPhotos() {
  const [photos, setPhotos] = useState<AlbumPhoto[] | null>(null);
  const [viewing, setViewing] = useState<AlbumPhoto | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [notAuthenticated, setNotAuthenticated] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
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
    if (!file) {
      setFormError("Elige una foto de tu dispositivo.");
      return;
    }
    const cleanCaption = caption.trim();

    setSaving(true);
    setFormError("");
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setFormError("Tu sesión ha expirado. Inicia sesión de nuevo.");
        return;
      }
      // Subida real: el archivo va a Supabase Storage y en la BD queda la
      // URL pública que genera Storage.
      const publicUrl = await uploadUserImage(
        file,
        user.id,
        "album",
        `foto-${Date.now()}.jpg`,
      );
      const created = await addAlbumPhoto(accessToken, publicUrl, cleanCaption);
      setPhotos((current) => [created, ...(current ?? [])]);
      setFile(null);
      setPreviewUrl("");
      setCaption("");
      setFormOpen(false);
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "No se pudo guardar la foto. Intenta de nuevo.",
      );
    } finally {
      setSaving(false);
    }
  }

  function handleFileChange(nextFile: File | null) {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setFile(nextFile);
    setPreviewUrl(nextFile ? URL.createObjectURL(nextFile) : "");
    setFormError("");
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
              htmlFor="photo-file"
              className="text-label-sm font-semibold text-on-surface"
            >
              Foto de tu dispositivo (JPG, PNG, WEBP o GIF, máx. 5 MB)
            </label>
            <input
              id="photo-file"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              required
              onChange={(event) => handleFileChange(event.target.files?.[0] ?? null)}
              className="mt-1 block w-full rounded-xl border border-outline-variant bg-white p-2.5 text-sm text-on-surface file:mr-3 file:h-9 file:rounded-lg file:border-0 file:bg-tertiary file:px-3 file:text-sm file:font-semibold file:text-on-tertiary hover:file:opacity-90 focus:border-tertiary focus:outline-none"
            />
            {previewUrl ? (
              // Vista previa local del archivo elegido (blob:).
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Vista previa de la foto elegida"
                className="mt-2 h-32 w-32 rounded-xl border border-outline-variant object-cover"
              />
            ) : null}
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
              className="relative overflow-hidden rounded-2xl border border-outline-variant"
            >
              {/* Click en la foto: verla en grande con su descripcion. */}
              <button
                type="button"
                onClick={() => setViewing(photo)}
                aria-label={
                  photo.caption
                    ? `Ver foto: ${photo.caption}`
                    : "Ver foto en grande"
                }
                className="block w-full cursor-zoom-in"
              >
                {/* URL de usuario: <img> directo (el optimizador solo acepta
                    hosts en remotePatterns). */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={photo.caption || "Foto de tu álbum"}
                  className="aspect-square w-full object-cover"
                />
              </button>
              {photo.caption ? (
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-forest-deep/85 p-2 text-[11px] leading-4 text-white">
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

      {/* Visor de foto: imagen grande + descripcion, con Escape y clic
          fuera para cerrar. */}
      {viewing ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={viewing.caption || "Foto de tu álbum"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/90 p-4 backdrop-blur-sm"
          onClick={() => setViewing(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setViewing(null);
          }}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setViewing(null)}
              aria-label="Cerrar visor"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-on-surface shadow-md transition hover:bg-white"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
            {/* URL de usuario: <img> directo. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={viewing.url}
              alt={viewing.caption || "Foto de tu álbum"}
              className="max-h-[70vh] w-full bg-forest-deep/5 object-contain"
            />
            <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
              <div className="min-w-0">
                <p className="text-headline-sm text-on-surface">
                  {viewing.caption || "Sin descripción"}
                </p>
                <p className="mt-1 text-label-sm text-on-surface-variant">
                  {new Date(viewing.createdAt).toLocaleDateString("es-PE", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                icon={<Icon name="close" className="h-4 w-4" />}
                onClick={async () => {
                  await handleDelete(viewing.id);
                  setViewing(null);
                }}
              >
                Quitar foto
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
