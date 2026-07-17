import { Play } from "lucide-react";
import type { StudioType } from "@/features/creation-studio/model";
import { PercentSlidePreview } from "@/features/home/components/PercentSlidePreview";

export function CreativeResultVisual({
  ratio = "1:1",
  type,
  variant = 0,
}: {
  ratio?: string;
  type: StudioType;
  variant?: number;
}) {
  if (type === "presentation") return <PercentSlidePreview />;
  if (type === "video")
    return (
      <div
        className={`relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] ${variant === 0 ? "bg-[var(--sh-art-navy-deep)]" : "bg-[var(--sh-art-navy-muted)]"}`}
      >
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[var(--sh-art-sea-muted)]" />
        <div className="absolute bottom-[27%] left-[22%] h-[35%] w-[13%] rounded-t-[38%] bg-[var(--sh-art-gold-soft)]" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid size-12 place-items-center rounded-full bg-white/90 text-[var(--sh-brand-600)]">
            <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
          </span>
        </div>
      </div>
    );
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--sh-radius-sm)] ${ratio === "16:9" ? "aspect-video" : ratio === "4:3" ? "aspect-[4/3]" : "aspect-square"} ${variant === 0 ? "bg-[var(--sh-art-paper-green)]" : variant === 1 ? "bg-[var(--sh-art-paper-warm)]" : "bg-[var(--sh-art-paper-blue)]"}`}
    >
      <div className="absolute inset-x-[10%] bottom-[9%] h-[30%] rounded-[50%] bg-[var(--sh-art-wood)]/25" />
      {[21, 44, 67].map((left, index) => (
        <div
          className={`absolute bottom-[24%] h-[44%] w-[18%] rounded-t-[35%] ${index === 0 ? "bg-[var(--sh-art-gold)]" : index === 1 ? "bg-[var(--sh-art-coral)]" : "bg-[var(--sh-art-green)]"}`}
          key={left}
          style={{ left: `${String(left)}%` }}
        >
          <span className="absolute inset-x-[14%] bottom-[15%] h-[30%] rounded bg-white/80" />
        </div>
      ))}
    </div>
  );
}
