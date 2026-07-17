import { FileText, Music2 } from "lucide-react";
import type { ComponentType } from "react";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
import { PercentSlidePreview } from "@/features/home/components/PercentSlidePreview";

export type ArtifactType = "image" | "video" | "ppt_page" | "document" | "audio";

const ImagePreview = () => <CreativeResultVisual type="image" />;
const VideoPreview = () => <CreativeResultVisual type="video" />;
const PptPreview = () => <PercentSlidePreview compact />;
const DocumentPreview = () => (
  <div className="grid aspect-square place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)]">
    <div className="text-center">
      <FileText aria-hidden="true" className="mx-auto size-10 text-[var(--sh-brand-600)]" />
      <p className="mt-2 text-xs font-semibold text-[var(--sh-ink-strong)]">教案文档</p>
    </div>
  </div>
);
const AudioPreview = () => (
  <div className="flex aspect-square items-center justify-center gap-1 rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)]">
    {[18, 34, 26, 44, 30, 20, 38, 24].map((height, index) => (
      <span className="w-1.5 rounded-full bg-[var(--sh-success)]" key={index} style={{ height }} />
    ))}
    <Music2 aria-hidden="true" className="ml-2 size-5 text-[var(--sh-success)]" />
  </div>
);

export const artifactPreviewRegistry: Record<ArtifactType, ComponentType> = {
  image: ImagePreview,
  video: VideoPreview,
  ppt_page: PptPreview,
  document: DocumentPreview,
  audio: AudioPreview,
};
