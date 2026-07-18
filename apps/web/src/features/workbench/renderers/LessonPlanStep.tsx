import { Check, History, MessageSquareText, SearchCheck } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { lessonPlanData } from "@/features/content-definition/fixtures";
import type { ContentData } from "@/features/content-definition/model";
import {
  MarkdownDocument,
  type DocumentMode,
} from "@/features/workbench/components/MarkdownDocument";
import { NextStepNotice } from "@/features/workbench/components/NextStepNotice";
import { parseLessonPlan, serializeLessonPlan } from "@/features/workbench/lib/documentMarkdown";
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
  const initialData =
    savedPlan && typeof savedPlan === "object" ? (savedPlan as ContentData) : lessonPlanData;
  const documentTitle =
    lesson?.title.replace(/^第\s*\d+\s*课时\s*·\s*/, "") ?? project?.knowledge_point ?? "教案";
  const documentSubtitle = `${project?.grade ?? "年级待确认"}数学 · ${lesson?.title ?? "当前课时"}`;
  const savedMarkdown =
    typeof initialData.markdown === "string"
      ? initialData.markdown
      : serializeLessonPlan(initialData, documentTitle, documentSubtitle);
  const [draftData, setDraftData] = useState<ContentData>(initialData);
  const [markdown, setMarkdown] = useState(savedMarkdown);
  const [mode, setMode] = useState<DocumentMode>("preview");
  const [dirty, setDirty] = useState(false);
  const { openContextDrawer } = useWorkbenchUi();

  const savePlan = () => {
    const nextData = parseLessonPlan(markdown, draftData);
    setDraftData(nextData);
    saveMockDraft(
      planDraftKey,
      { ...nextData, markdown },
      {
        lessonId,
        nodeKey: "lesson-plan",
        projectId,
      },
    );
    updateMockNodeState(projectId, lessonId, "lesson-plan", {
      title: "生成教案",
      status: approved ? "approved" : "review_required",
    });
    setDirty(false);
  };

  const approvePlan = () => {
    const nextData = parseLessonPlan(markdown, draftData);
    setDraftData(nextData);
    saveMockDraft(
      planDraftKey,
      { ...nextData, markdown },
      {
        lessonId,
        nodeKey: "lesson-plan",
        projectId,
      },
    );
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
        title={documentTitle}
      />
      {approved ? (
        <NextStepNotice
          detail="教案已经确认，可以开始安排课堂课件页面。"
          label="安排 PPT 页面"
          to={`/app/projects/${projectId}/lessons/${lessonId}/work/ppt-outline`}
        />
      ) : null}
      <MarkdownDocument
        ariaLabel="教案正文"
        dirty={dirty}
        extraActions={
          <>
            <IconButton label="查看参考内容" onClick={() => openContextDrawer("references")}>
              <MessageSquareText aria-hidden="true" />
            </IconButton>
            <IconButton label="查看检查结果" onClick={() => openContextDrawer("checks")}>
              <SearchCheck aria-hidden="true" />
            </IconButton>
            <IconButton label="查看历史记录" onClick={() => openContextDrawer("history")}>
              <History aria-hidden="true" />
            </IconButton>
          </>
        }
        markdown={markdown}
        mode={mode}
        onChange={(nextMarkdown) => {
          setMarkdown(nextMarkdown);
          setDraftData(parseLessonPlan(nextMarkdown, draftData));
          setDirty(true);
        }}
        onModeChange={setMode}
        onSave={savePlan}
        title="完整教案"
      />
    </div>
  );
}
