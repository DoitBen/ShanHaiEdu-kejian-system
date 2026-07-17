import { ChevronLeft } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CreationAdvancedPanel } from "@/features/creation-studio/CreationAdvancedPanel";
import type { CreationAdvancedSettings } from "@/features/creation-studio/CreationAdvancedPanel";
import { CreationResultsPanel } from "@/features/creation-studio/CreationResultsPanel";
import { CreationSetupPanel } from "@/features/creation-studio/CreationSetupPanel";
import type { CreationSettings } from "@/features/creation-studio/CreationSetupPanel";
import type { CreationStage, StudioType } from "@/features/creation-studio/model";
import { PromptReviewDialog } from "@/features/creation-studio/PromptReviewDialog";
import { studioRegistry } from "@/features/creation-studio/registry";
import {
  SaveToProjectDialog,
  type SaveResultDescriptor,
} from "@/features/save-to-project/SaveToProjectDialog";
import { Button } from "@/shared/ui/Button";
import { downloadExampleFile } from "@/shared/lib/downloadExampleFile";
import { saveMockDraft, useMockRuntime } from "@/shared/api/mocks/runtime";

const stageAction: Record<CreationStage, string> = {
  draft: "开始生成",
  running: "正在制作",
  ready: "采用这个结果",
  adopted: "保存到项目",
  saved: "已保存到项目",
};

const creationStages: CreationStage[] = ["draft", "running", "ready", "adopted", "saved"];

type SavedCreation = {
  advancedSettings: CreationAdvancedSettings;
  stage: CreationStage;
  candidate: number;
  description: string;
  settings: CreationSettings;
  savedTarget?: string;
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
  const runtime = useMockRuntime();
  const stateKey = `creation:${type}:state`;
  const stored = runtime.drafts[stateKey]?.value as Partial<SavedCreation> | undefined;
  const fallbackDescription = getCreationDescription(type);
  const stage = creationStages.includes(stored?.stage as CreationStage)
    ? (stored?.stage as CreationStage)
    : "draft";
  const candidate = typeof stored?.candidate === "number" ? stored.candidate : 0;
  const description =
    typeof stored?.description === "string" ? stored.description : fallbackDescription;
  const savedTarget = typeof stored?.savedTarget === "string" ? stored.savedTarget : undefined;
  const settings = useMemo<CreationSettings>(
    () => ({
      candidateCount: stored?.settings?.candidateCount ?? "3",
      duration: stored?.settings?.duration ?? "10",
      ratio: stored?.settings?.ratio ?? "16:9",
      referenceName: stored?.settings?.referenceName ?? "",
      style: stored?.settings?.style ?? "paper",
    }),
    [stored?.settings],
  );
  const advancedSettings = useMemo<CreationAdvancedSettings>(
    () => ({
      composition:
        stored?.advancedSettings?.composition ??
        "主体位于画面中部，保留清晰前后层次；不出现复杂背景。",
      negativePrompt:
        stored?.advancedSettings?.negativePrompt ??
        "文字、水印、Logo、准确数字、过度卡通化、恐怖元素。",
      referenceStrength: stored?.advancedSettings?.referenceStrength ?? 65,
    }),
    [stored?.advancedSettings],
  );
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [promptOpen, setPromptOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const descriptionLabel =
    type === "video" ? "画面怎样变化" : type === "presentation" ? "课件主题与课堂用途" : "画面内容";

  const updateCreation = (patch: Partial<SavedCreation>) => {
    saveMockDraft(stateKey, {
      advancedSettings,
      candidate,
      description,
      settings,
      stage,
      ...patch,
    });
  };

  useEffect(() => {
    if (stage !== "running") return;
    const timer = window.setTimeout(() => {
      saveMockDraft(stateKey, {
        advancedSettings,
        candidate,
        description,
        settings,
        stage: "ready",
      });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [advancedSettings, candidate, description, settings, stage, stateKey]);

  const generate = () => {
    updateCreation({ stage: "running" });
  };

  const advance = () => {
    if (stage === "draft") {
      generate();
    } else if (stage === "ready") {
      updateCreation({ stage: "adopted" });
    } else if (stage === "adopted") {
      setSaveOpen(true);
    }
  };

  const changeCandidate = (nextCandidate: number) => {
    updateCreation({
      candidate: nextCandidate,
      savedTarget: undefined,
      stage: stage === "adopted" ? "ready" : stage,
    });
  };

  const result: SaveResultDescriptor = {
    id: `creation-${type}-candidate-${String(candidate + 1)}`,
    title: `${config.title} · 候选 ${String(candidate + 1)}`,
    type: type === "presentation" ? "ppt_page" : type,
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
                onDescriptionChange={(nextDescription) =>
                  updateCreation({ description: nextDescription })
                }
                onPrompt={() => setPromptOpen(true)}
                onSettingsChange={(patch) =>
                  updateCreation({ settings: { ...settings, ...patch } })
                }
                onStart={advance}
                settings={settings}
                type={type}
              />
            ) : (
              <CreationResultsPanel
                candidate={candidate}
                onDownload={() => {
                  const filename =
                    type === "image"
                      ? `${config.title}_候选${String(candidate + 1)}.svg`
                      : type === "video"
                        ? `${config.title}_候选${String(candidate + 1)}_预览说明.txt`
                        : `${config.title}_候选${String(candidate + 1)}_页面预览.html`;
                  const content =
                    type === "image"
                      ? `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#dceee8"/><rect x="120" y="610" width="784" height="180" rx="32" fill="#9a6d44"/><circle cx="350" cy="470" r="120" fill="#f1b94b"/><circle cx="512" cy="430" r="120" fill="#f29472"/><circle cx="674" cy="470" r="120" fill="#64a992"/><text x="512" y="900" text-anchor="middle" fill="#17324d" font-size="38" font-family="sans-serif">${config.title} · 候选 ${String(candidate + 1)}</text></svg>`
                      : type === "video"
                        ? `${config.title}视频候选预览说明\n候选：${String(candidate + 1)}\n画幅：16:9\n当前文件用于核对镜头、时长和状态。`
                        : `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>${config.title}页面预览</title><style>body{font-family:sans-serif;margin:48px;color:#17324d}section{aspect-ratio:16/9;border:1px solid #dbe3ec;margin:24px 0;padding:40px;background:white}</style><h1>${config.title} · 候选 ${String(candidate + 1)}</h1><section><h2>认识百分数</h2><p>每页只承担一个教学任务。</p></section><section><h2>生活中的百分数</h2><p>从真实数据进入整体与部分的关系。</p></section></html>`;
                  downloadExampleFile(
                    filename,
                    content,
                    type === "image"
                      ? "image/svg+xml;charset=utf-8"
                      : type === "presentation"
                        ? "text/html;charset=utf-8"
                        : undefined,
                  );
                }}
                onCandidateChange={changeCandidate}
                onModify={() => setAdvancedOpen(true)}
                onRegenerate={generate}
                savedTarget={savedTarget}
                stage={stage}
                type={type}
              />
            )}
          </div>
        </main>
        {advancedOpen ? (
          <CreationAdvancedPanel
            onChange={(patch) =>
              updateCreation({ advancedSettings: { ...advancedSettings, ...patch } })
            }
            onClose={() => setAdvancedOpen(false)}
            settings={advancedSettings}
          />
        ) : null}
      </div>

      <PromptReviewDialog
        description={description}
        onOpenChange={setPromptOpen}
        onSave={(nextDescription) => updateCreation({ description: nextDescription })}
        open={promptOpen}
      />
      <SaveToProjectDialog
        onOpenChange={setSaveOpen}
        onSaved={(savedResult) => {
          const projectTitle = runtime.projects.find(
            (project) => project.id === savedResult.projectId,
          )?.title;
          updateCreation({
            savedTarget: `${projectTitle ?? "目标项目"} · ${savedResult.slotLabel}`,
            stage: "saved",
          });
        }}
        open={saveOpen}
        result={result}
      />
    </div>
  );
}
