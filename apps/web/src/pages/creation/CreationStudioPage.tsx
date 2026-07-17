import { ChevronLeft } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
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
import { downloadExampleFile } from "@/shared/lib/downloadExampleFile";
import { saveMockDraft, useMockRuntime } from "@/shared/api/mocks/runtime";

const creationStages: CreationStage[] = ["draft", "running", "ready", "adopted", "saved"];

type SavedCreation = {
  advancedSettings: CreationAdvancedSettings;
  stage: CreationStage;
  candidate: number;
  description: string;
  generation: number;
  hasUnappliedChanges: boolean;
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

function getImageDimensions(ratio: string) {
  if (ratio === "16:9") return { height: 900, width: 1600 };
  if (ratio === "4:3") return { height: 900, width: 1200 };
  return { height: 1024, width: 1024 };
}

function downloadCreationResult({
  candidate,
  ratio,
  title,
  type,
}: {
  candidate: number;
  ratio: string;
  title: string;
  type: StudioType;
}) {
  const candidateLabel = String(candidate + 1);
  if (type === "image") {
    const { height, width } = getImageDimensions(ratio);
    const fontSize = Math.round(Math.min(width, height) * 0.04);
    const content = `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width)}" height="${String(height)}" viewBox="0 0 ${String(width)} ${String(height)}"><rect width="100%" height="100%" fill="#F5EDE0"/><ellipse cx="50%" cy="73%" rx="39%" ry="10%" fill="#9A7659" opacity=".28"/><rect x="24%" y="28%" width="15%" height="42%" rx="48" fill="#C98A5C"/><rect x="42.5%" y="24%" width="15%" height="46%" rx="48" fill="#D4A5A5"/><rect x="61%" y="28%" width="15%" height="42%" rx="48" fill="#7F9D78"/><text x="50%" y="92%" text-anchor="middle" fill="#6B5344" font-size="${String(fontSize)}" font-family="sans-serif">${title} · 作品 ${candidateLabel}</text></svg>`;
    downloadExampleFile(
      `${title}_作品${candidateLabel}.svg`,
      content,
      "image/svg+xml;charset=utf-8",
    );
    return;
  }
  if (type === "video") {
    downloadExampleFile(
      `${title}_作品${candidateLabel}_预览说明.txt`,
      `${title}视频预览说明\n作品：${candidateLabel}\n画幅：${ratio}\n可用来查看镜头、时长和画面。`,
    );
    return;
  }
  downloadExampleFile(
    `${title}_作品${candidateLabel}_页面预览.html`,
    `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>${title}页面预览</title><style>body{font-family:Inter,"PingFang SC","Microsoft YaHei",sans-serif;margin:48px;color:#5C5248;background:#FFF9F2}section{aspect-ratio:16/9;border:1px solid #E8DCCE;border-radius:16px;margin:24px 0;padding:40px;background:#FAF3E9;box-shadow:0 2px 8px rgba(166,139,110,.08)}h1,h2{color:#6B5344}</style><h1>${title} · 作品 ${candidateLabel}</h1><section><h2>认识百分数</h2><p>每页只承担一个教学任务。</p></section><section><h2>生活中的百分数</h2><p>从真实数据进入整体与部分的关系。</p></section></html>`,
    "text/html;charset=utf-8",
  );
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
  const generation = typeof stored?.generation === "number" ? stored.generation : 0;
  const hasUnappliedChanges = stored?.hasUnappliedChanges === true;
  const description =
    typeof stored?.description === "string" ? stored.description : fallbackDescription;
  const savedTarget = typeof stored?.savedTarget === "string" ? stored.savedTarget : undefined;
  const settings = useMemo<CreationSettings>(
    () => ({
      candidateCount: stored?.settings?.candidateCount ?? "3",
      duration: stored?.settings?.duration ?? "10",
      ratio: stored?.settings?.ratio ?? (type === "image" ? "1:1" : "16:9"),
      referenceName: stored?.settings?.referenceName ?? "",
      style: stored?.settings?.style ?? "paper",
    }),
    [stored?.settings, type],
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
  const mainRef = useRef<HTMLElement>(null);
  const descriptionLabel =
    type === "video" ? "画面怎样变化" : type === "presentation" ? "课件主题与课堂用途" : "画面内容";

  const updateCreation = (patch: Partial<SavedCreation>) => {
    saveMockDraft(stateKey, {
      advancedSettings,
      candidate,
      description,
      generation,
      hasUnappliedChanges,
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
        generation,
        hasUnappliedChanges: false,
        settings,
        stage: "ready",
      });
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [advancedSettings, candidate, description, generation, settings, stage, stateKey]);

  const generate = (nextDescription = description) => {
    const normalizedDescription = nextDescription.trim();
    if (!normalizedDescription) return;
    setAdvancedOpen(false);
    setPromptOpen(false);
    updateCreation({
      candidate: 0,
      description: normalizedDescription,
      generation: generation + 1,
      hasUnappliedChanges: false,
      savedTarget: undefined,
      stage: "running",
    });
    window.requestAnimationFrame(() => {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
      window.scrollTo({ behavior, top: 0 });
      mainRef.current?.scrollTo({
        behavior,
        top: 0,
      });
    });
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
      stage: stage === "adopted" || stage === "saved" ? "ready" : stage,
    });
  };

  const result: SaveResultDescriptor = {
    id: `creation-${type}-candidate-${String(candidate + 1)}`,
    title: `${config.title} · 作品 ${String(candidate + 1)}`,
    type: type === "presentation" ? "ppt_page" : type,
  };

  return (
    <div className="flex min-h-[calc(100vh-var(--sh-topbar-height))] flex-col bg-[var(--sh-surface-canvas)]">
      <header className="flex min-h-[60px] flex-wrap items-center gap-3 border-b border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-4 md:px-6">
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
        <span className="ml-auto rounded-full bg-[var(--sh-success-soft)] px-2.5 py-1 text-xs font-medium text-[var(--sh-success-strong)]">
          {stage === "running" ? "正在创作" : "草稿已保存"}
        </span>
      </header>

      <div
        className={`grid min-h-0 flex-1 ${advancedOpen && stage === "draft" ? "lg:grid-cols-[minmax(0,1fr)_320px]" : "grid-cols-1"}`}
      >
        <main className="min-w-0 overflow-y-auto p-4 md:px-5 md:py-4" ref={mainRef}>
          <div className="mx-auto max-w-[1040px]">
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
                advancedOpen={advancedOpen}
                advancedPanel={
                  <CreationAdvancedPanel
                    embedded
                    onChange={(patch) =>
                      updateCreation({
                        advancedSettings: { ...advancedSettings, ...patch },
                        hasUnappliedChanges: true,
                        savedTarget: undefined,
                        stage: stage === "running" ? "running" : "ready",
                      })
                    }
                    settings={advancedSettings}
                  />
                }
                candidate={candidate}
                candidateCount={Math.max(1, Number.parseInt(settings.candidateCount, 10) || 3)}
                description={description}
                generation={generation}
                hasUnappliedChanges={hasUnappliedChanges}
                onDownload={() =>
                  downloadCreationResult({
                    candidate,
                    ratio: settings.ratio,
                    title: config.title,
                    type,
                  })
                }
                onAdvance={advance}
                onAdvancedOpenChange={setAdvancedOpen}
                onCandidateChange={changeCandidate}
                onDescriptionChange={(nextDescription) =>
                  updateCreation({
                    description: nextDescription,
                    hasUnappliedChanges: true,
                    savedTarget: undefined,
                    stage: stage === "running" ? "running" : "ready",
                  })
                }
                onPromptReview={() => setPromptOpen(true)}
                onRegenerate={() => generate()}
                ratio={settings.ratio}
                savedTarget={savedTarget}
                stage={stage}
                type={type}
              />
            )}
          </div>
        </main>
        {advancedOpen && stage === "draft" ? (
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
        onRegenerate={stage === "draft" ? undefined : generate}
        onSave={(nextDescription) =>
          updateCreation({
            description: nextDescription,
            ...(stage === "draft"
              ? {}
              : {
                  hasUnappliedChanges: true,
                  savedTarget: undefined,
                  stage: stage === "running" ? "running" : "ready",
                }),
          })
        }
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
