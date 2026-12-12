"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Icon } from "./Icon";
import { MobileMenu } from "./MobileMenu";

/**
 * Barra superior. El avatar refleja la sesión real: si hay usuario lleva a
 * /perfil; si no, a /auth. La insignia de notificaciones era un valor falso
 * ("2" hardcodeado) y se retiró hasta que exista un sistema real.
 */
export function Topbar() {
  const [email, setEmail] = useState<string | null>(null);
  const [initials, setInitials] = useState("·");
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();

    const readUser = (user: {
      email?: string;
      user_metadata?: Record<string, unknown>;
    } | null) => {
      if (user) {
        setEmail(user.email ?? null);
        const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
        const nombre = typeof meta.nombre === "string" ? meta.nombre : "";
        const source = nombre || user.email || "";
        setInitials(
          source
            .split(/[\s@.]+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase() ?? "")
            .join("") || "·",
        );
        setAvatarUrl(typeof meta.avatar_url === "string" ? meta.avatar_url : "");
      } else {
        setEmail(null);
        setAvatarUrl("");
      }
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isActive) readUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (isActive) readUser(session?.user ?? null);
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-outline-variant bg-surface/95 px-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <MobileMenu />
        <button
          type="button"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm sm:px-4"
        >
          <Icon name="pin" className="h-4 w-4 shrink-0 text-amber-vivid" />
          <span className="truncate">Piura, Perú</span>
          <Icon
            name="chevron-down"
            className="h-4 w-4 shrink-0 text-on-surface-variant"
          />
        </button>
      </div>

      <Link
        href="/rutas"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low sm:inline-flex"
      >
        <Icon name="route" className="h-4 w-4 shrink-0 text-tertiary" />
        Rutas
      </Link>

      <Link
        href="/como-moverte"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low lg:inline-flex"
      >
        <Icon name="navigation" className="h-4 w-4 shrink-0 text-tertiary" />
        Moverte
      </Link>

      <Link
        href="/para-negocios"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low lg:inline-flex"
      >
        <Icon name="store" className="h-4 w-4 shrink-0 text-tertiary" />
        Negocios
      </Link>

      <Link
        href="/ayuda"
        className="hidden items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm transition hover:bg-surface-container-low lg:inline-flex"
      >
        <Icon name="comment" className="h-4 w-4 shrink-0 text-tertiary" />
        Ayuda
      </Link>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/favoritos"
          aria-label="Favoritos"
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-white text-on-surface transition hover:bg-surface-container-low"
        >
          <Icon name="heart" className="h-5 w-5" />
        </Link>
        {email ? (
          <Link
            href="/perfil"
            aria-label="Mi perfil"
            className="flex items-center gap-2 rounded-full p-1 hover:bg-surface-container-low"
            title={email}
          >
            {avatarUrl ? (
              // URL del usuario: <img> directo (el optimizador solo acepta
              // hosts en remotePatterns).
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt="Tu foto de perfil"
                className="h-10 w-10 rounded-full border-2 border-white object-cover"
              />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-forest-deep text-sm font-bold text-white">
                {initials}
              </span>
            )}
            <Icon
              name="chevron-down"
              className="hidden h-4 w-4 text-on-surface-variant sm:block"
            />
          </Link>
        ) : (
          <>
            <Link
              href="/auth"
              className="inline-flex min-h-[40px] items-center rounded-full border border-outline-variant bg-white px-4 text-sm font-semibold text-on-surface shadow-sm transition hover:bg-surface-container-low"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/auth?modo=registro"
              className="inline-flex min-h-[40px] items-center rounded-full bg-amber-vivid px-4 text-sm font-semibold text-forest-deep shadow-sm transition hover:opacity-90"
            >
              Crear cuenta
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
