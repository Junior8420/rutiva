import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/app/Icon";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backHref,
  backLabel = "Volver",
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
      <div className="max-w-3xl">
        {backHref ? (
          <Link
            href={backHref}
            className="mb-3 inline-flex items-center gap-1.5 text-label-sm font-semibold text-tertiary hover:underline"
          >
            <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
            {backLabel}
          </Link>
        ) : null}
        {eyebrow ? (
          <p className="text-label-sm font-semibold uppercase tracking-[0.18em] text-tertiary">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1 text-[32px] leading-[36px] font-bold tracking-tight text-on-surface sm:text-[40px] sm:leading-[44px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-body-md leading-6 text-on-surface-variant">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}