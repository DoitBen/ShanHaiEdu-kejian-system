import type { ContractWorkflowStatus } from "@/entities/workflow/model";

export type AutomationMode = "manual" | "assisted" | "automatic";

export type ProjectSummary = {
  id: string;
  title: string;
  knowledgePoint: string;
  grade: string;
  textbookEdition: string;
  currentLesson: string;
  nextAction: string;
  progressLabel: string;
  updatedAt: string;
};

export type LessonSummary = {
  id: string;
  title: string;
  scope: string;
  duration: number;
  planStatus: ContractWorkflowStatus;
  introStatus: ContractWorkflowStatus;
  pptStatus: ContractWorkflowStatus;
  videoStatus: ContractWorkflowStatus;
};
