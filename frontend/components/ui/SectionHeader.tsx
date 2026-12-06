import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/app/Icon";

interface SectionHeaderProps {
  title: string;
  description?: string;
  icon?: IconName;
  actionLabel?: string;
  href?: string;
  action?: ReactNode;
}

export function SectionHeader({
  title,
  description,
  icon,
  actionLabel,
  href,
  action,
}: SectionHeaderProps) {
  const actionNode =
    action ??
    (actionLabel && href ? (
      <Link
        href={href}
        className="inline-flex shrink-0 items-center gap-1 text-label-sm font-semibold text-tertiary hover:underline"
      >
        {actionLabel}
        <Icon name="arrow-right" className="h-4 w-4" />
      </Link>
    ) : null);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {icon ? <Icon name={icon} className="h-5 w-5 shrink-0 text-tertiary" /> : null}
          <h2 className="text-headline-md text-on-surface">{title}</h2>
        </div>
        {description ? (
          <p className="mt-1 text-body-sm text-on-surface-variant">{description}</p>
        ) : null}
      </div>
      {actionNode}
    </div>
  );
}