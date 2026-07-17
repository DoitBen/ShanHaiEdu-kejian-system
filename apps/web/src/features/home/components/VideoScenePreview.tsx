import { Play } from "lucide-react";

export function VideoScenePreview({ variant = 0 }: { variant?: number }) {
  const source =
    variant % 2 === 0
      ? "/assets/creation/video-label-detective.svg"
      : "/assets/creation/video-classroom-question.svg";

  return (
    <div
      aria-label="课堂导入视频画面预览"
      className="group relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-player)] shadow-[var(--sh-shadow-card)]"
      role="img"
    >
      <img
        alt=""
        className="size-full object-cover transition-transform duration-[var(--sh-duration-slow)] group-hover:scale-[1.015]"
        decoding="async"
        src={source}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--sh-surface-inverse)]/42 via-transparent to-transparent" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid size-12 place-items-center rounded-full bg-[var(--sh-surface-elevated)]/94 text-[var(--sh-brand-700)] shadow-[var(--sh-shadow-floating)] backdrop-blur-sm transition-transform duration-[var(--sh-duration-fast)] group-hover:scale-105">
          <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
        </span>
      </div>
      <p className="absolute bottom-3 left-4 text-xs font-medium text-white">
        一杯果汁里的数学秘密 · 00:42
      </p>
    </div>
  );
}
