import { Icon } from "@/components/app/Icon";

export function Rating({
  value,
  reviews,
  className = "",
}: {
  value: number;
  reviews?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-label-sm text-on-surface ${className}`}
    >
      <Icon name="star" className="h-4 w-4 fill-amber-gold text-amber-gold" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {reviews !== undefined ? (
        <span className="text-on-surface-variant">({reviews})</span>
      ) : null}
    </span>
  );
}