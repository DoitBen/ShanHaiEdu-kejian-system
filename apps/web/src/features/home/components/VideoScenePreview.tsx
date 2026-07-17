import { Play } from "lucide-react";

export function VideoScenePreview() {
  return (
    <div
      aria-label="课堂导入视频画面预览"
      className="relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] bg-[var(--sh-art-navy-deep)] shadow-[var(--sh-shadow-card)]"
    >
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-[var(--sh-art-sea)]" />
      <div className="absolute left-[14%] top-[23%] size-[18%] rounded-full bg-[var(--sh-art-gold-soft)] shadow-[var(--sh-art-glow)]" />
      <div className="absolute bottom-[21%] right-[18%] h-[26%] w-[22%] rounded-t-[48%] bg-[var(--sh-art-cream)]" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid size-12 place-items-center rounded-full bg-white/90 text-[var(--sh-brand-600)] shadow-lg">
          <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
        </span>
      </div>
      <p className="absolute bottom-3 left-4 text-xs font-medium text-[var(--sh-art-navy-deep)]">
        一杯果汁里的数学秘密 · 00:42
      </p>
    </div>
  );
}
