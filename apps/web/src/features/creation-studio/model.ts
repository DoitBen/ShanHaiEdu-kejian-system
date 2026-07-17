import type { LucideIcon } from "lucide-react";

export type StudioType = "image" | "video" | "presentation";
export type CreationStage = "draft" | "running" | "ready" | "adopted" | "saved";

export type CreationSettings = {
  candidateCount: string;
  duration: string;
  model: string;
  ratio: string;
  referenceName: string;
  style: string;
};

export const presentationPreviewPages = [
  "封面",
  "生活中的百分数",
  "百格图里的 37%",
  "百分数表示什么",
  "课堂回望",
] as const;

export type StudioConfig = {
  type: StudioType;
  path: string;
  title: string;
  entryTitle: string;
  description: string;
  primaryLabel: string;
  icon: LucideIcon;
};
