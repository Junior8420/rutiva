import type { ReactNode } from "react";

const variants = {
  default:
    "border border-outline-variant bg-surface-container-low text-on-surface-variant",
  amber: "border border-amber-vivid/30 bg-amber-gold/20 text-amber-vivid",
  green:
    "border border-tertiary/20 bg-tertiary-container text-on-tertiary-container",
  outline: "border border-outline-variant bg-white text-on-surface-variant",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-label-sm ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}