import { Icon, type IconName } from "@/components/app/Icon";

export function StatCard({
  label,
  value,
  icon,
  hint,
}: {
  label: string;
  value: string;
  icon: IconName;
  hint?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-white p-4 shadow-sm">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tertiary-container text-tertiary">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-label-sm text-on-surface-variant">{label}</p>
        <p className="text-title-md text-on-surface">{value}</p>
        {hint ? (
          <p className="text-label-sm text-on-surface-variant">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}