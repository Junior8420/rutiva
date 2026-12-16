"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiRequestError, getFavorites } from "@/lib/api";
import { createClient } from "@/lib/supabase/client";
import { uploadUserImage } from "@/lib/uploadImage";
import { Icon } from "@/components/app/Icon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { type Favorite, type FavoriteType } from "@/lib/rutivaData";


const TYPE_LABEL: Record<FavoriteType, string> = {
  destino: "Destino",
  ruta: "Ruta",
  negocio: "Negocio",
  album: "Álbum",
};

const TYPE_CLASS: Record<FavoriteType, string> = {
  destino: "bg-amber-vivid text-forest-deep",
  ruta: "bg-emerald-vivid text-on-primary",
  negocio: "bg-sky-accent text-forest-deep",
  album: "bg-purple-accent text-on-primary",
};

type Profile = {
  email: string;
  createdAt: string;
  interests: string[];
  avatarUrl: string;
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function initials(email: string): string {
  const localPart = email.split("@")[0] ?? "";
  const cleaned = localPart.replace(/[^a-zA-Z0-9]/g, "");
  if (cleaned.length === 0) {
    return "R";
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export default function PerfilPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [favorites, setFavorites] = useState<Favorite[] | null>(null);
  const [notAuthenticated, setNotAuthenticated] = useState(false);
  const [favoritesError, setFavoritesError] = useState("");
  const [shared, setShared] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState("");

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();

    async function loadProfile() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.access_token) {
        if (isActive) {
          setLoading(false);
          setNotAuthenticated(true);
        }
        return;
      }

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        if (isActive) {
          setLoading(false);
          setNotAuthenticated(true);
        }
        return;
      }

      const rawInterests =
        user.user_metadata?.intereses ?? user.user_metadata?.interests;
      const interests = Array.isArray(rawInterests)
        ? rawInterests.filter((item): item is string => typeof item === "string")
        : [];

      if (isActive) {
        setProfile({
          email: user.email ?? "",
          createdAt: user.created_at ?? "",
          interests,
          avatarUrl:
            typeof user.user_metadata?.avatar_url === "string"
              ? user.user_metadata.avatar_url
              : "",
        });
      }

      try {
        const favorites = await getFavorites(session.access_token);
        if (isActive) {
          setFavorites(favorites);
          setFavoritesError("");
        }
      } catch (error) {
        if (!isActive) {
          return;
        }

        if (error instanceof ApiRequestError && error.status === 401) {
          setNotAuthenticated(true);
          setProfile(null);
          return;
        }

        setFavorites([]);
        setFavoritesError(
          "No pudimos cargar tus favoritos. Revisa tu conexión e intenta de nuevo."
        );
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    void loadProfile();

    return () => {
      isActive = false;
    };
  }, []);

  async function handleLogout() {
    await createClient().auth.signOut();
    router.replace("/auth");
    router.refresh();
  }

  // Edición de foto de perfil: el archivo se sube a Supabase Storage
  // (bucket user-photos, carpeta del usuario) y queda la URL pública en
  // user_metadata.avatar_url.
  async function handleSavePhoto() {
    setPhotoError("");

    if (!photoFile) {
      setPhotoError("Elige una foto de tu dispositivo.");
      return;
    }

    setSavingPhoto(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setPhotoError("Tu sesión ha expirado. Inicia sesión de nuevo.");
        return;
      }

      const publicUrl = await uploadUserImage(
        photoFile,
        user.id,
        "perfil",
        `avatar.jpg`, // upsert: reemplaza la foto anterior
      );

      const { error: updateError } = await supabase.auth.updateUser({
        data: { avatar_url: publicUrl },
      });
      if (updateError) {
        setPhotoError("No pudimos guardar tu foto. Intenta de nuevo.");
        return;
      }

      setProfile((current) =>
        current ? { ...current, avatarUrl: publicUrl } : current,
      );
      setEditingPhoto(false);
      setPhotoFile(null);
    } catch (error) {
      setPhotoError(
        error instanceof Error
          ? error.message
          : "No pudimos guardar tu foto. Intenta de nuevo.",
      );
    } finally {
      setSavingPhoto(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-body-sm text-on-surface-variant">Cargando tu perfil…</p>
      </div>
    );
  }

  if (notAuthenticated || !profile) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-outline-variant/70 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-vivid text-forest-deep">
            <Icon name="user" className="h-7 w-7" />
          </span>
          <h1 className="mt-4 text-headline-md text-on-surface">
            Inicia sesión para ver tu perfil
          </h1>
          <p className="mt-2 text-body-sm text-on-surface-variant">
            Tu perfil, tus datos personales y tus favoritos son privados.
            Inicia sesión o crea una cuenta para continuar.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button href="/auth">Iniciar sesión</Button>
            <Button variant="outline" href="/explorar">
              Explorar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const savedCount = favorites?.length ?? 0;

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {profile.avatarUrl ? (
              // <img> y no next/image: la URL la pone el usuario y el
              // optimizador solo acepta hosts en remotePatterns.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt="Tu foto de perfil"
                className="h-24 w-24 shrink-0 rounded-full border border-outline-variant object-cover"
              />
            ) : (
              <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-forest-deep text-2xl font-bold text-amber-gold">
                {initials(profile.email)}
              </span>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[32px] leading-[36px] font-bold tracking-tight text-on-surface sm:text-[40px] sm:leading-[44px]">
                  Mi perfil
                </h1>
                <Badge variant="green">
                  <Icon name="check" className="h-3.5 w-3.5" />
                  Cuenta activa
                </Badge>
              </div>
              <p className="mt-1 break-all text-body-sm text-on-surface-variant">
                {profile.email}
              </p>
              <p className="mt-1 text-label-sm text-on-surface-variant">
                Miembro desde {formatDate(profile.createdAt)}
              </p>
              <button
                type="button"
                onClick={() => {
                  setEditingPhoto((current) => !current);
                  setPhotoError("");
                  setPhotoFile(null);
                  setPhotoPreview("");
                }}
                className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-outline-variant bg-white px-3 text-xs font-semibold text-on-surface transition hover:bg-surface-container-low"
              >
                <Icon name="camera" className="h-4 w-4" />
                {profile.avatarUrl ? "Cambiar foto" : "Editar foto"}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              icon={<Icon name="logout" className="h-4 w-4" />}
              onClick={handleLogout}
            >
              Cerrar sesión
            </Button>
            <Button
              icon={<Icon name="share" className="h-4 w-4" />}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href);
                  setShared(true);
                  window.setTimeout(() => setShared(false), 2000);
                } catch {
                  setShared(false);
                }
              }}
            >
              {shared ? "Enlace copiado" : "Compartir perfil"}
            </Button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <StatCard
            label="Favoritos"
            value={String(savedCount)}
            icon="heart"
            hint="destinos, rutas y negocios"
          />
          <StatCard
            label="Intereses"
            value={String(profile.interests.length)}
            icon="grid"
            hint="categorías seleccionadas"
          />
          <StatCard
            label="Miembro desde"
            value={formatDate(profile.createdAt)}
            icon="calendar"
            hint="cuenta de usuario"
          />
        </div>

        {editingPhoto ? (
          <form
            className="mt-4 flex flex-col gap-2 rounded-2xl border border-outline-variant bg-surface-cream p-4 sm:flex-row sm:items-start"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSavePhoto();
            }}
          >
            <div className="flex-1">
              <label
                htmlFor="avatar-file"
                className="text-label-sm font-semibold text-on-surface"
              >
                Foto de tu dispositivo (JPG, PNG, WEBP o GIF, máx. 5 MB)
              </label>
              <input
                id="avatar-file"
                name="avatar-file"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(event) => {
                  const nextFile = event.target.files?.[0] ?? null;
                  setPhotoFile(nextFile);
                  setPhotoPreview(nextFile ? URL.createObjectURL(nextFile) : "");
                  setPhotoError("");
                }}
                className="mt-1 block w-full rounded-xl border border-outline-variant bg-white p-2.5 text-sm text-on-surface file:mr-3 file:h-9 file:rounded-lg file:border-0 file:bg-tertiary file:px-3 file:text-sm file:font-semibold file:text-on-tertiary hover:file:opacity-90 focus:border-tertiary focus:outline-none"
              />
              {photoPreview ? (
                // Vista previa local del archivo elegido (blob:).
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoPreview}
                  alt="Vista previa de tu nueva foto"
                  className="mt-2 h-20 w-20 rounded-full border border-outline-variant object-cover"
                />
              ) : null}
              {photoError ? (
                <p className="mt-1 text-xs font-medium text-error" role="alert">
                  {photoError}
                </p>
              ) : null}
            </div>
            <div className="flex items-end gap-2 sm:pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingPhoto(false)}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={savingPhoto}>
                {savingPhoto ? "Guardando…" : "Guardar foto"}
              </Button>
            </div>
          </form>
        ) : null}
      </section>

      {favoritesError ? (
        <div className="rounded-2xl border border-amber-vivid/40 bg-amber-gold/10 p-3 text-label-sm text-forest-deep">
          {favoritesError}
        </div>
      ) : null}

      <section id="favoritos">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-headline-md text-on-surface">Favoritos</h2>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Los destinos, rutas y negocios que guardaste en tu cuenta.
            </p>
          </div>
          <Button href="/favoritos" variant="outline">
            Ver todos
          </Button>
        </div>

        {favorites === null ? (
          <div className="mt-4 rounded-3xl border border-dashed border-outline-variant bg-white p-8 text-center">
            <p className="text-body-sm text-on-surface-variant">
              Cargando favoritos…
            </p>
          </div>
        ) : favorites.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-outline-variant bg-white p-8 text-center">
            <Icon
              name="heart"
              className="mx-auto h-10 w-10 text-on-surface-variant"
            />
            <p className="mt-3 text-body-md text-on-surface">
              Todavía no tienes favoritos
            </p>
            <p className="mx-auto mt-1 max-w-md text-body-sm text-on-surface-variant">
              Guarda tu primer destino, ruta o negocio desde explorar.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Button href="/explorar">Explorar destinos</Button>
              <Button variant="outline" href="/rutas">
                Ver rutas
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {favorites.slice(0, 4).map((favorite) => (
              <Link
                key={favorite.id}
                href={favorite.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-outline-variant/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={favorite.image}
                    alt={favorite.alt}
                    fill
                    sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-label-sm font-semibold ${TYPE_CLASS[favorite.type]}`}
                  >
                    {TYPE_LABEL[favorite.type]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <p className="text-title-md text-on-surface">
                    {favorite.title}
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    {favorite.detail}
                  </p>
                  <p className="mt-auto inline-flex items-start gap-1 text-label-sm text-on-surface-variant">
                    <Icon name="pin" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {favorite.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section id="intereses">
        <div className="rounded-3xl border border-outline-variant/70 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-headline-md text-on-surface">Intereses</h2>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Categorías que seleccionaste en el onboarding para personalizar
                tus recomendaciones.
              </p>
            </div>
            <Button href="/onboarding" variant="ghost">
              Editar intereses
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {profile.interests.length > 0 ? (
              profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-outline-variant bg-surface-container-low px-3 py-1.5 text-label-sm font-medium text-on-surface"
                >
                  {interest}
                </span>
              ))
            ) : (
              <p className="text-body-sm text-on-surface-variant">
                Aún no has seleccionado intereses. Completa el onboarding para
                recibir recomendaciones a tu medida.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}