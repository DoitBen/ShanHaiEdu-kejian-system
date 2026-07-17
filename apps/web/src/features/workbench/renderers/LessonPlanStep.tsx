import { Check, History, MessageSquareText, Save, SearchCheck } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { ContentDefinitionRenderer } from "@/features/content-definition/ContentDefinitionRenderer";
import { lessonPlanData, lessonPlanDefinition } from "@/features/content-definition/fixtures";
import type { ContentData } from "@/features/content-definition/model";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import type { LessonSummary } from "@/entities/project/model";
import { saveMockDraft, updateMockNodeState, useMockRuntime } from "@/shared/api/mocks/runtime";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { IconButton } from "@/shared/ui/IconButton";
import { StatusBadge } from "@/shared/ui/StatusBadge";

export function LessonPlanStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const lessonDraftKey = `project:${projectId}:lessons`;
  const lessonItems = runtime.drafts[lessonDraftKey]?.value;
  const lesson = Array.isArray(lessonItems)
    ? (lessonItems as LessonSummary[]).find((item) => item.id === lessonId)
    : undefined;
  const project = runtime.projects.find((item) => item.id === projectId);
  const planDraftKey = `project:${projectId}:lesson:${lessonId}:lesson-plan`;
  const savedPlan = runtime.drafts[planDraftKey]?.value;
  const nodeState = runtime.nodeStates[`${projectId}:${lessonId}:lesson-plan`];
  const approved = nodeState?.status === "approved";
  const [draftData, setDraftData] = useState<ContentData>(() =>
    savedPlan && typeof savedPlan === "object" ? (savedPlan as ContentData) : lessonPlanData,
  );
  const [dirty, setDirty] = useState(false);
  const { openContextDrawer } = useWorkbenchUi();

  const savePlan = () => {
    saveMockDraft(planDraftKey, draftData, {
      lessonId,
      nodeKey: "lesson-plan",
      projectId,
    });
    updateMockNodeState(projectId, lessonId, "lesson-plan", {
      title: "生成教案",
      status: approved ? "approved" : "review_required",
    });
    setDirty(false);
  };

  const approvePlan = () => {
    saveMockDraft(planDraftKey, draftData, {
      lessonId,
      nodeKey: "lesson-plan",
      projectId,
    });
    updateMockNodeState(projectId, lessonId, "lesson-plan", {
      title: "生成教案",
      status: "approved",
    });
    if (Array.isArray(lessonItems)) {
      saveMockDraft(
        lessonDraftKey,
        (lessonItems as LessonSummary[]).map((item) =>
          item.id === lessonId ? { ...item, planStatus: "approved" as const } : item,
        ),
        { projectId, nodeKey: "lesson-division" },
      );
    }
    setDirty(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button disabled={approved} onClick={approvePlan} size="lg">
            <Check aria-hidden="true" />
            {approved ? "教案已确认" : "确认教案并继续"}
          </Button>
        }
        description="逐段检查并直接修改。确认后 PPT 才能开始；课堂导入方案不受影响。"
        eyebrow={`当前要做：修改并确认${lesson?.title ?? "当前课时"}教案`}
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title={
          lesson?.title.replace(/^第\s*\d+\s*课时\s*·\s*/, "") ?? project?.knowledge_point ?? "教案"
        }
      />
      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-white p-2">
        <IconButton label="查看参考内容" onClick={() => openContextDrawer("references")}>
          <MessageSquareText aria-hidden="true" />
        </IconButton>
        <IconButton label="查看检查结果" onClick={() => openContextDrawer("checks")}>
          <SearchCheck aria-hidden="true" />
        </IconButton>
        <IconButton label="查看历史记录" onClick={() => openContextDrawer("history")}>
          <History aria-hidden="true" />
        </IconButton>
        <span className="mx-1 h-6 w-px bg-[var(--sh-line-subtle)]" />
        {dirty ? (
          <button
            className="inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-sm font-semibold text-[var(--sh-brand-600)] hover:bg-[var(--sh-brand-50)]"
            onClick={savePlan}
            type="button"
          >
            <Save aria-hidden="true" className="size-4" />
            保存修改
          </button>
        ) : (
          <span className="px-3 text-xs text-[var(--sh-success)]">所有修改已保存</span>
        )}
      </div>
      <article className="mt-5 rounded-[var(--sh-radius-md)] bg-white px-5 py-2 shadow-[var(--sh-shadow-card)] md:px-9">
        <div className="border-b border-[var(--sh-line-subtle)] py-6 text-center">
          <p className="text-sm text-[var(--sh-ink-muted)]">
            {project?.grade ?? "年级待确认"}数学 · {lesson?.title ?? "当前课时"}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[var(--sh-ink-strong)]">
            {project?.knowledge_point ?? "教案"}
          </h2>
        </div>
        <ContentDefinitionRenderer
          data={draftData}
          definition={lessonPlanDefinition}
          onChange={(next) => {
            setDraftData(next);
            setDirty(true);
          }}
        />
      </article>
    </div>
  );
}
