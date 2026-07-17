export function PercentSlidePreview({ compact = false }: { compact?: boolean }) {
  const cells = Array.from({ length: 100 }, (_, index) => index < 37);

  return (
    <div
      aria-label="百分数课堂课件页面预览"
      className="relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] bg-white p-5 shadow-[var(--sh-shadow-card)]"
    >
      <p className="text-xs font-semibold text-[var(--sh-brand-600)]">百分数表示什么？</p>
      <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-5">
        <div className="grid grid-cols-10 gap-px rounded-md bg-[var(--sh-line-default)] p-px">
          {cells.map((filled, index) => (
            <span
              className={
                filled ? "aspect-square bg-[var(--sh-art-gold)]" : "aspect-square bg-white"
              }
              key={index}
            />
          ))}
        </div>
        <div className="text-center">
          <strong
            className={
              compact
                ? "text-xl text-[var(--sh-ink-strong)]"
                : "text-3xl text-[var(--sh-ink-strong)]"
            }
          >
            37%
          </strong>
          <p className="mt-1 text-[10px] text-[var(--sh-ink-muted)]">每 100 格中涂了 37 格</p>
        </div>
      </div>
    </div>
  );
}
