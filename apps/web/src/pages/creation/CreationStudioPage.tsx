import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { CreationAdvancedPanel } from "@/features/creation-studio/CreationAdvancedPanel";
import { CreationResultsPanel } from "@/features/creation-studio/CreationResultsPanel";
import { CreationSetupPanel } from "@/features/creation-studio/CreationSetupPanel";
import type { CreationStage, StudioType } from "@/features/creation-studio/model";
import { PromptReviewDialog } from "@/features/creation-studio/PromptReviewDialog";
import { studioRegistry } from "@/features/creation-studio/registry";
import { SaveToProjectDialog } from "@/features/save-to-project/SaveToProjectDialog";
import { Button } from "@/shared/ui/Button";

const stageAction: Record<CreationStage, string> = {
  draft: "开始生成",
  running: "正在制作",
  ready: "采用这个结果",
  adopted: "保存到项目",
  saved: "已保存到项目",
};

function getCreationDescription(type: StudioType) {
  if (type === "video") {
    return "三瓶果汁依次落在桌面，镜头向前推进并停在不同标签上。人物发现只看数字无法公平比较。";
  }
  if (type === "presentation") {
    return "为六年级学生制作一套认识百分数的课堂 PPT，强调整体与部分的关系，每页一个教学任务。";
  }
  return "三瓶不同标签的果汁放在自然光木桌上，纸艺微缩风格，标签不出现准确文字和数字。";
}

export function CreationStudioPage({ type }: { type: StudioType }) {
  const config = studioRegistry[type];
  const [stage, setStage] = useState<CreationStage>("draft");
  const [candidate, setCandidate] = useState(0);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [promptOpen, setPromptOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const description = getCreationDescription(type);
  const descriptionLabel =
    type === "video" ? "画面怎样变化" : type === "presentation" ? "课件主题与课堂用途" : "画面内容";

  const advance = () => {
    if (stage === "draft") {
      setStage("running");
      window.setTimeout(() => setStage("ready"), 650);
    } else if (stage === "ready") {
      setStage("adopted");
    } else if (stage === "adopted") {
      setSaveOpen(true);
    }
  };

  const changeCandidate = (nextCandidate: number) => {
    setCandidate(nextCandidate);
    if (stage === "adopted") setStage("ready");
  };

  return (
    <div className="flex min-h-[calc(100vh-var(--sh-topbar-height))] flex-col bg-[var(--sh-surface-canvas)]">
      <header className="flex min-h-16 flex-wrap items-center gap-3 border-b border-[var(--sh-line-subtle)] bg-white px-4 md:px-6">
        <Link
          aria-label="返回创作中心"
          className="grid size-10 place-items-center rounded-[var(--sh-radius-sm)] text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)]"
          to="/app/creation"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Link>
        <div className="min-w-0">
          <p className="text-xs text-[var(--sh-ink-muted)]">独立创作</p>
          <h1 className="truncate font-semibold text-[var(--sh-ink-strong)]">{config.title}</h1>
        </div>
        <span className="ml-auto text-xs text-[var(--sh-success)]">草稿已保存</span>
        {stage !== "draft" ? (
          <Button disabled={stage === "running" || stage === "saved"} onClick={advance}>
            {stageAction[stage]}
          </Button>
        ) : null}
      </header>

      <div
        className={`grid min-h-0 flex-1 ${advancedOpen ? "lg:grid-cols-[minmax(0,1fr)_380px]" : "grid-cols-1"}`}
      >
        <main className="min-w-0 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-5xl">
            {stage === "draft" ? (
              <CreationSetupPanel
                config={config}
                description={description}
                descriptionLabel={descriptionLabel}
                onAdvanced={() => setAdvancedOpen(true)}
                onPrompt={() => setPromptOpen(true)}
                onStart={advance}
                type={type}
              />
            ) : (
              <CreationResultsPanel
                candidate={candidate}
                onCandidateChange={changeCandidate}
                stage={stage}
                type={type}
              />
            )}
          </div>
        </main>
        {advancedOpen ? <CreationAdvancedPanel onClose={() => setAdvancedOpen(false)} /> : null}
      </div>

      <PromptReviewDialog
        description={description}
        onOpenChange={setPromptOpen}
        open={promptOpen}
      />
      <SaveToProjectDialog
        onOpenChange={setSaveOpen}
        onSaved={() => setStage("saved")}
        open={saveOpen}
      />
    </div>
  );
}
