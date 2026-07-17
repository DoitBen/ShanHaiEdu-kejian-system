import { Download, LoaderCircle, Settings2, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { CreationResultCanvas } from "@/features/creation-studio/CreationResultCanvas";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
import type { CreationStage, StudioType } from "@/features/creation-studio/model";
import {
  appendTeacherSuggestion,
  teacherPromptSuggestions,
} from "@/features/creation-studio/teacherPromptSuggestions";
import { Button } from "@/shared/ui/Button";

type CreationResultsPanelProps = {
  advancedOpen: boolean;
  advancedPanel: ReactNode;
  candidate: number;
  candidateCount: number;
  description: string;
  generation: number;
  hasUnappliedChanges: boolean;
  ratio: string;
  savedTarget?: string;
  stage: CreationStage;
  type: StudioType;
  onAdvancedOpenChange: (open: boolean) => void;
  onAdvance: () => void;
  onCandidateChange: (candidate: number) => void;
  onDescriptionChange: (description: string) => void;
  onDownload: () => void;
  onPromptReview: () => void;
  onRegenerate: () => void;
};

export function CreationResultsPanel({
  advancedOpen,
  advancedPanel,
  candidate,
  candidateCount,
  description,
  generation,
  hasUnappliedChanges,
  onAdvancedOpenChange,
  onAdvance,
  onCandidateChange,
  onDescriptionChange,
  onDownload,
  onPromptReview,
  onRegenerate,
  ratio,
  savedTarget,
  stage,
  type,
}: CreationResultsPanelProps) {
  const running = stage === "running";
  const renderedGeneration = running ? Math.max(0, generation - 1) : generation;
  const visualWidth = type === "image" ? "max-w-[448px]" : "max-w-[560px]";
  const candidates = Array.from({ length: candidateCount }, (_, index) => index);
  const redoLabel = type === "image" ? "按新要求再画一组" : "按新要求再做一组";
  const downloadLabel =
    type === "image" ? "下载这张图片" : type === "video" ? "下载视频说明" : "下载课件预览";
  const nextAction = running
    ? "作品正在准备中。完成后先比较几张备选，再决定用哪一张。"
    : hasUnappliedChanges
      ? `你已经改好创作要求。下一步点击“${redoLabel}”。`
      : stage === "ready"
        ? `先比较 ${String(candidateCount)} 张作品。满意就点“就用这张”；想调整，就改上面的创作要求。`
        : stage === "adopted"
          ? "这张已经选好了。下一步点击“保存到项目”，以后做教案或课件时就能找到它。"
          : "作品已经保存。你可以回到项目继续制作，也可以留在这里再创作一组。";

  return (
    <section aria-busy={running} aria-label="创作结果" data-generation={generation}>
      <div className="mx-auto grid max-w-[824px] gap-4 xl:grid-cols-[minmax(0,488px)_320px] xl:items-start xl:justify-center">
        <div className="min-w-0">
          <div
            className="rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-soft)] p-3 shadow-[var(--sh-shadow-card)] sm:p-4"
            data-testid="creation-preview-panel"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[var(--sh-ink-strong)]">
                  {running
                    ? "正在创作"
                    : generation > 1
                      ? `新一组作品 · 当前第 ${String(candidate + 1)} 张`
                      : `当前作品 ${String(candidate + 1)}`}
                </p>
                <p className="text-xs text-[var(--sh-ink-default)]">
                  从 {candidateCount} 张里挑一张
                </p>
              </div>
              <span className="rounded-full border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)]/80 px-2.5 py-1 text-xs text-[var(--sh-ink-muted)]">
                {type === "image"
                  ? ratio === "1:1"
                    ? "方形画面"
                    : ratio === "16:9"
                      ? "宽屏画面"
                      : "横向画面"
                  : type === "video"
                    ? "视频预览"
                    : "课件预览"}
              </span>
            </div>
            <div
              className={`mx-auto w-full ${visualWidth}`}
              data-render-generation={renderedGeneration}
              data-testid="creation-main-visual"
            >
              <CreationResultCanvas
                candidate={candidate}
                generation={renderedGeneration}
                ratio={ratio}
                running={running}
                type={type}
              />
            </div>
          </div>

          <div aria-label="备选作品" className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {candidates.map((item) => (
              <button
                aria-label={`备选作品 ${String(item + 1)}`}
                aria-pressed={candidate === item}
                className={`w-[88px] shrink-0 rounded-[var(--sh-radius-md)] border bg-[var(--sh-surface-base)] p-1.5 text-left transition-[border-color,box-shadow,transform] duration-[var(--sh-duration-fast)] hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-55 ${candidate === item ? "border-[var(--sh-brand-500)] ring-2 ring-[var(--sh-brand-100)]" : "border-[var(--sh-line-default)] hover:border-[var(--sh-brand-300)] hover:shadow-[var(--sh-shadow-card)]"}`}
                disabled={running}
                key={item}
                onClick={() => onCandidateChange(item)}
                type="button"
              >
                <CreativeResultVisual
                  ratio={ratio}
                  type={type}
                  variant={(item + renderedGeneration) % 3}
                />
                <span className="mt-1 block text-center text-xs font-semibold text-[var(--sh-ink-strong)]">
                  作品 {item + 1}
                </span>
              </button>
            ))}
          </div>
        </div>

        <aside
          aria-label="创作要求调整"
          className="rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] p-4 shadow-[var(--sh-shadow-card)] xl:sticky xl:top-0"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-semibold text-[var(--sh-ink-strong)]">调整创作要求</h2>
              <p className="mt-0.5 text-xs text-[var(--sh-ink-muted)]">
                改一改要求，再创作一组看看
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-[var(--sh-ink-strong)] ${hasUnappliedChanges ? "bg-[var(--sh-warning-soft)]" : "bg-[var(--sh-success-soft)]"}`}
            >
              {hasUnappliedChanges ? "有新修改" : "已自动保存"}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-1">
            <button
              aria-pressed={!advancedOpen}
              className={`min-h-9 rounded-[var(--sh-radius-sm)] px-3 text-sm font-medium transition-[color,background-color,box-shadow] duration-[var(--sh-duration-fast)] ${!advancedOpen ? "bg-[var(--sh-surface-elevated)] text-[var(--sh-ink-strong)] shadow-[var(--sh-shadow-card)]" : "text-[var(--sh-ink-muted)] hover:text-[var(--sh-ink-strong)]"}`}
              onClick={() => onAdvancedOpenChange(false)}
              type="button"
            >
              创作要求
            </button>
            <button
              aria-pressed={advancedOpen}
              className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[var(--sh-radius-sm)] px-3 text-sm font-medium transition-[color,background-color,box-shadow] duration-[var(--sh-duration-fast)] disabled:cursor-wait disabled:opacity-50 ${advancedOpen ? "bg-[var(--sh-surface-elevated)] text-[var(--sh-ink-strong)] shadow-[var(--sh-shadow-card)]" : "text-[var(--sh-ink-muted)] hover:text-[var(--sh-ink-strong)]"}`}
              onClick={() => onAdvancedOpenChange(true)}
              disabled={running}
              type="button"
            >
              <Settings2 aria-hidden="true" className="size-4" />
              画面细节
            </button>
          </div>

          <div className="mt-4 min-h-[232px]">
            {advancedOpen ? (
              advancedPanel
            ) : (
              <div>
                <label className="block" htmlFor="creation-result-prompt">
                  <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">
                    创作要求
                  </span>
                  <textarea
                    className="mt-2 min-h-36 w-full resize-y rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] p-3 text-sm leading-6 transition-[border-color,box-shadow] duration-[var(--sh-duration-fast)] hover:border-[var(--sh-line-strong)] focus:border-[var(--sh-brand-500)] focus:shadow-[var(--sh-shadow-focus)]"
                    id="creation-result-prompt"
                    disabled={running}
                    onChange={(event) => onDescriptionChange(event.target.value)}
                    value={description}
                  />
                </label>
                <div className="mt-2 flex items-center justify-between gap-3 text-xs text-[var(--sh-ink-muted)]">
                  <span>改好后再创作一组，新要求就会生效</span>
                  <button
                    className="font-semibold text-[var(--sh-brand-600)] hover:text-[var(--sh-brand-700)] disabled:cursor-wait disabled:opacity-50"
                    disabled={running}
                    onClick={onPromptReview}
                    type="button"
                  >
                    查看全部要求
                  </button>
                </div>
                <div aria-label="课堂创作建议" className="mt-3 flex flex-wrap gap-2">
                  {teacherPromptSuggestions[type].slice(0, 2).map((suggestion) => (
                    <button
                      className="min-h-8 shrink-0 rounded-full border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-2.5 text-xs font-medium text-[var(--sh-brand-700)] transition-colors duration-[var(--sh-duration-fast)] hover:border-[var(--sh-brand-300)] hover:bg-[var(--sh-surface-elevated)] disabled:cursor-wait disabled:opacity-50"
                      disabled={running}
                      key={suggestion.label}
                      onClick={() =>
                        onDescriptionChange(appendTeacherSuggestion(description, suggestion))
                      }
                      type="button"
                    >
                      + {suggestion.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 border-l-2 border-[var(--sh-brand-300)] pl-3">
            <p className="text-sm leading-6 text-[var(--sh-ink-default)]">
              <span className="font-semibold text-[var(--sh-brand-700)]">接下来：</span>
              {nextAction}
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--sh-line-subtle)] pt-4">
            <Button
              className={`w-full ${hasUnappliedChanges ? "order-1" : "order-2"}`}
              disabled={running || description.trim().length === 0}
              onClick={onRegenerate}
              variant={hasUnappliedChanges ? "primary" : "secondary"}
            >
              {running ? (
                <LoaderCircle
                  aria-hidden="true"
                  className="animate-spin motion-reduce:animate-none"
                />
              ) : (
                <Sparkles aria-hidden="true" />
              )}
              {running ? "正在创作新作品" : redoLabel}
            </Button>
            {stage === "ready" || stage === "adopted" ? (
              <Button
                className={`w-full ${hasUnappliedChanges ? "order-2" : "order-1"}`}
                disabled={hasUnappliedChanges}
                onClick={onAdvance}
                title={hasUnappliedChanges ? "请先按新要求再创作一组" : undefined}
                variant={hasUnappliedChanges ? "secondary" : "primary"}
              >
                {stage === "ready" ? "就用这张" : "保存到项目"}
              </Button>
            ) : null}
            <Button
              className="order-3 w-full"
              disabled={running}
              onClick={onDownload}
              variant="quiet"
            >
              <Download aria-hidden="true" />
              {downloadLabel}
            </Button>
          </div>

          {stage === "saved" ? (
            <p className="mt-3 rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)] p-3 text-sm font-semibold text-[var(--sh-ink-strong)]">
              已放进“{savedTarget ?? "目标项目"}”，可在项目的素材与成果中查看。
            </p>
          ) : null}
        </aside>
      </div>
    </section>
  );
}
