import type { MediaItem } from "@/data/media";

/**
 * Renders a real image when the manifest has one; otherwise an intentional,
 * clearly labelled placeholder that tells the team exactly what to supply.
 */
export default function MediaFrame({
  item,
  className = "",
  tone = "forest",
  priority = false,
  showBrief = true,
}: {
  item: MediaItem;
  className?: string;
  tone?: "forest" | "stone" | "wood";
  priority?: boolean;
  showBrief?: boolean;
}) {
  if (item.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.src}
        alt={item.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  const tones = {
    forest: "from-[#2b3a2d] via-[#22302500] to-[#141c16]",
    stone: "from-[#a59f92] via-[#8d887d] to-[#6f6b62]",
    wood: "from-[#9a7a58] via-[#7c5f43] to-[#4d3b2b]",
  } as const;
  return (
    <div
      role="img"
      aria-label={`${item.alt} (photograph pending)`}
      className={`relative h-full w-full overflow-hidden bg-forest bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
        <defs>
          <pattern id="contour" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M0 32 Q16 20 32 32 T64 32" fill="none" stroke="#F4EFE6" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contour)" />
      </svg>
      {showBrief && (
        <div className="absolute inset-x-0 bottom-0 p-4 text-ivory/70">
          <p className="eyebrow text-[9px] text-ember/90">Photograph pending</p>
          <p className="mt-1 max-w-[28ch] text-[11px] leading-snug">{item.brief}</p>
        </div>
      )}
    </div>
  );
}
