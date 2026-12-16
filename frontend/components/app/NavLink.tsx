"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

export function NavLink({
  href,
  label,
  icon,
  badge,
  active,
  className,
}: {
  href: string;
  label: string;
  icon: IconName;
  badge?: string;
  active?: boolean;
  className?: string;
}) {
  const pathname = usePathname();
  const isCurrent =
    active ?? (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className={cn(
        "flex min-h-[44px] items-center gap-2 rounded-xl px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold",
        isCurrent
          ? "bg-amber-vivid font-semibold text-forest-deep"
          : "text-on-primary/90 hover:bg-white/10 hover:text-white",
        className,
      )}
    >
      <Icon name={icon} className="h-5 w-5 shrink-0" />
      <span className="flex-1 leading-tight">{label}</span>
      {badge ? (
        <span className="shrink-0 rounded-full bg-tertiary-container px-1.5 py-0.5 text-[10px] font-semibold text-on-tertiary-container">
          {badge}
        </span>
      ) : null}
    </Link>
  );
}

export function NavSection({
  children,
  label,
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      {label ? (
        <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-on-primary/50">
          {label}
        </p>
      ) : null}
      {children}
    </div>
  );
}