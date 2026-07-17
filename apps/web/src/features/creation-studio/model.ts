import type { LucideIcon } from "lucide-react";

export type StudioType = "image" | "video" | "presentation";
export type CreationStage = "draft" | "running" | "ready" | "adopted" | "saved";

export type StudioConfig = {
  type: StudioType;
  path: string;
  title: string;
  entryTitle: string;
  description: string;
  primaryLabel: string;
  icon: LucideIcon;
};
