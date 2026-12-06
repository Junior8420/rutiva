import { Icon } from "@/components/app/Icon";
import type { Sticker } from "@/lib/rutivaData";

export function StickerTile({ sticker }: { sticker: Sticker }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-outline-variant/70 bg-white p-4 text-center shadow-sm">
      <div
        className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 ${
          sticker.unlocked
            ? "border-amber-vivid bg-amber-gold/20 text-amber-vivid"
            : "border-outline-variant bg-surface-container-high text-on-surface-variant"
        }`}
      >
        <Icon name={sticker.icon} className="h-7 w-7" />
        {!sticker.unlocked ? (
          <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-on-surface-variant shadow-sm">
            <Icon name="lock" className="h-3.5 w-3.5" />
          </span>
        ) : null}
      </div>
      <p className="text-label-sm leading-tight text-on-surface">{sticker.name}</p>
      <p className="text-label-sm text-on-surface-variant">{sticker.category}</p>
    </div>
  );
}