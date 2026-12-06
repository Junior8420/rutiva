"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icon";

const tabs: Array<{
  href: string;
  label: string;
  icon: IconName;
}> = [
  { href: "/", label: "Inicio", icon: "home" },
  { href: "/explorar", label: "Explorar", icon: "compass" },
  { href: "/rutas", label: "Rutas", icon: "route" },
  { href: "/favoritos", label: "Favoritos", icon: "heart" },
  { href: "/como-moverte", label: "Moverte", icon: "navigation" },
  { href: "/perfil", label: "Perfil", icon: "user" },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación inferior"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-white/10 bg-primary pb-[env(safe-area-inset-bottom)] text-on-primary lg:hidden"
    >
      {tabs.map((tab) => {
        const isActive =
          tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-[64px] flex-col items-center justify-center gap-1 text-[10px] font-medium ${
              isActive ? "text-amber-gold" : "text-on-primary/60"
            }`}
          >
            <Icon name={tab.icon} className="h-5 w-5" />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}