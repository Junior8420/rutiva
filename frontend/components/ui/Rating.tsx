import { Icon } from "@/components/app/Icon";

export function Rating({
  value,
  reviews,
  className = "",
}: {
  value: number | null | undefined;
  reviews?: number;
  className?: string;
}) {
  if (value === null || value === undefined || value === 0) {
    return (
      <span
        className={`inline-flex items-center gap-1 text-label-sm text-on-surface-variant ${className}`}
      >
        <Icon name="star" className="h-4 w-4 text-outline" />
        <span>Sin valoración</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 text-label-sm text-on-surface ${className}`}
    >
      <Icon name="star" className="h-4 w-4 fill-amber-gold text-amber-gold" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {typeof reviews === "number" && reviews > 0 ? (
        <span className="text-on-surface-variant">({reviews})</span>
      ) : null}
    </span>
  );
}