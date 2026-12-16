"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Icon } from "./Icon";
import { MobileMenu } from "./MobileMenu";

/**
 * Barra superior. El avatar abre un menú de usuario interactivo
 * (mejores prácticas: 3-7 ítems, cabecera con nombre y correo,
 * "Cerrar sesión" al final separado, cierre con clic fuera y Escape).
 */
export function Topbar({ guestMode = false }: { guestMode?: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [initials, setInitials] = useState("·");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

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
        setNombre(nombre || (user.email ?? "").split("@")[0] || "");
      } else {
        setEmail(null);
        setAvatarUrl("");
        setNombre("");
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

  // Cerrar el menú con clic fuera o Escape.
  useEffect(() => {
    if (!menuOpen) return;

    function onPointerDown(event: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  async function handleLogout() {
    setMenuOpen(false);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/auth");
    router.refresh();
  }

  const menuItems = [
    { href: "/perfil", label: "Mi perfil", icon: "user" as const },
    { href: "/favoritos", label: "Mis favoritos", icon: "heart" as const },
    { href: "/album", label: "Mi álbum", icon: "album" as const },
    { href: "/estampitas", label: "Estampitas", icon: "sticker" as const },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-outline-variant bg-surface/95 px-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        {guestMode ? null : <MobileMenu />}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-outline-variant bg-white px-3 text-sm font-medium text-on-surface shadow-sm sm:px-4"
        >
          <Icon name="pin" className="h-4 w-4 shrink-0 text-amber-vivid" />
          <span className="truncate">Piura, Perú</span>
        </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/favoritos"
          aria-label="Favoritos"
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-white text-on-surface transition hover:bg-surface-container-low"
        >
          <Icon name="heart" className="h-5 w-5" />
        </Link>
        {email ? (
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Abrir menú de usuario"
              onClick={() => setMenuOpen((current) => !current)}
              className="flex items-center gap-2 rounded-full p-1 transition hover:bg-surface-container-low"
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
                className={`hidden h-4 w-4 text-on-surface-variant transition sm:block ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen ? (
              <div
                role="menu"
                aria-label="Menú de usuario"
                className="absolute right-0 top-full z-40 mt-2 w-64 overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-xl"
              >
                <div className="flex items-center gap-3 border-b border-outline-variant/60 bg-surface-container-low px-4 py-3">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatarUrl}
                      alt=""
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep text-sm font-bold text-white">
                      {initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-label-sm font-semibold text-on-surface">
                      {nombre || "Viajero"}
                    </p>
                    <p className="truncate text-xs text-on-surface-variant">
                      {email}
                    </p>
                  </div>
                </div>

                <nav className="flex flex-col p-1.5">
                  {menuItems.map((item) => (
                    <Link
                      key={item.href}
                      role="menuitem"
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-on-surface transition hover:bg-surface-container-low"
                    >
                      <Icon name={item.icon} className="h-4 w-4 text-on-surface-variant" />
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="border-t border-outline-variant/60 p-1.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => void handleLogout()}
                    className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-error transition hover:bg-error/10"
                  >
                    <Icon name="logout" className="h-4 w-4" />
                    Cerrar sesión
                  </button>
                </div>
              </div>
            ) : null}
          </div>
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
