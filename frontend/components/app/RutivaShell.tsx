"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AppSidebar } from "./AppSidebar";
import { MobileTabBar } from "./MobileTabBar";
import { SiteFooter } from "./SiteFooter";
import { Topbar } from "./Topbar";

/**
 * Con sesión: shell completo (sidebar + topbar + contenido + footer + tab bar
 * móvil). Sin sesión (visitante): solo portada/topbar/footer — la app se
 * desbloquea al crear cuenta o iniciar sesión.
 */
export function RutivaShell({
  children,
  authenticated,
}: {
  children: ReactNode;
  authenticated: boolean;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/auth" || pathname === "/onboarding";

  if (isAuthPage) {
    return <div className="min-h-screen bg-surface">{children}</div>;
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-surface text-on-surface">
        <Topbar guestMode />
        <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-5 sm:px-6 lg:py-8">
          {children}
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <div className="lg:flex lg:items-start">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-5 sm:px-6 lg:px-6 lg:py-6">
            {children}
          </main>
          <SiteFooter />
        </div>
      </div>
      <MobileTabBar />
    </div>
  );
}
