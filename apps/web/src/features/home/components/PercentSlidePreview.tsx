export function PercentSlidePreview({
  compact = false,
  variant = 0,
}: {
  compact?: boolean;
  variant?: number;
}) {
  const source =
    variant % 2 === 0
      ? "/assets/creation/slide-percent-cover.svg"
      : "/assets/creation/slide-percent-grid.svg";

  return (
    <div
      aria-label="百分数课堂课件页面预览"
      className={`relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-elevated)] shadow-[var(--sh-shadow-card)] ${compact ? "ring-1 ring-[var(--sh-line-subtle)]" : ""}`}
      role="img"
    >
      <img alt="" className="size-full object-cover" decoding="async" src={source} />
    </div>
  );
}
