import { Download } from "lucide-react";
import { useState } from "react";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
import type { CreationStage, StudioType } from "@/features/creation-studio/model";
import { Button } from "@/shared/ui/Button";
import { ProgressStage } from "@/shared/ui/ProgressStage";

type CreationResultsPanelProps = {
  candidate: number;
  stage: CreationStage;
  type: StudioType;
  onCandidateChange: (candidate: number) => void;
  onDownload: () => void;
  onModify: () => void;
  onRegenerate: () => void;
  savedTarget?: string;
};

const presentationPages = [
  "封面",
  "生活中的百分数",
  "百格图里的 37%",
  "百分数表示什么",
  "课堂回望",
];

function PresentationResult() {
  const [page, setPage] = useState(2);
  return (
    <div className="grid gap-4 md:grid-cols-[160px_minmax(0,1fr)]">
      <aside
        aria-label="PPT 页面"
        className="flex gap-2 overflow-x-auto pb-2 md:block md:space-y-2 md:overflow-y-auto md:pb-0"
      >
        {presentationPages.map((label, index) => (
          <button
            aria-pressed={page === index}
            className={`w-32 shrink-0 rounded-[var(--sh-radius-sm)] border bg-white p-2 text-left md:w-full ${page === index ? "border-[var(--sh-brand-500)] ring-2 ring-[var(--sh-brand-100)]" : "border-[var(--sh-line-subtle)]"}`}
            key={label}
            onClick={() => setPage(index)}
            type="button"
          >
            <CreativeResultVisual type="presentation" variant={index} />
            <span className="mt-1.5 block truncate text-xs font-medium text-[var(--sh-ink-strong)]">
              {index + 1}. {label}
            </span>
          </button>
        ))}
      </aside>
      <div className="min-w-0">
        <CreativeResultVisual type="presentation" variant={page} />
        <p className="mt-2 text-center text-xs text-[var(--sh-ink-muted)]">
          第 {page + 1} 页 · {presentationPages[page]}
        </p>
      </div>
    </div>
  );
}

export function CreationResultsPanel({
  candidate,
  onDownload,
  onCandidateChange,
  onModify,
  onRegenerate,
  savedTarget,
  stage,
  type,
}: CreationResultsPanelProps) {
  return (
    <section>
      {stage === "running" ? (
        <ProgressStage
          detail="可以离开页面，任务会继续运行"
          label={type === "video" ? "正在准备画面并生成视频候选" : "正在生成候选作品"}
        />
      ) : null}
      <div className="mt-4 rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-4 md:p-8">
        <div className={`mx-auto ${type === "image" ? "max-w-2xl" : "max-w-5xl"}`}>
          {type === "presentation" ? (
            <PresentationResult />
          ) : (
            <CreativeResultVisual type={type} variant={candidate} />
          )}
        </div>
      </div>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {[0, 1, 2].map((item) => (
          <button
            aria-label={`候选 ${String(item + 1)}`}
            aria-pressed={candidate === item}
            className={`w-32 shrink-0 rounded-[var(--sh-radius-sm)] border bg-white p-2 ${candidate === item ? "border-[var(--sh-brand-500)]" : "border-[var(--sh-line-subtle)]"}`}
            key={item}
            onClick={() => onCandidateChange(item)}
            type="button"
          >
            <CreativeResultVisual type={type} variant={item} />
            <span className="mt-1.5 block text-xs font-semibold text-[var(--sh-ink-strong)]">
              候选 {item + 1}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button disabled={stage === "running"} onClick={onModify} variant="secondary">
          提出修改
        </Button>
        <Button disabled={stage === "running"} onClick={onRegenerate} variant="quiet">
          重新生成
        </Button>
        <Button disabled={stage === "running"} onClick={onDownload} variant="quiet">
          <Download aria-hidden="true" />
          下载示例文件
        </Button>
      </div>
      {stage === "saved" ? (
        <p className="mt-4 rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)] p-4 text-sm font-semibold text-[var(--sh-success)]">
          已保存到“{savedTarget ?? "目标项目"}”，可在项目的素材与成果中查看。
        </p>
      ) : null}
    </section>
  );
}
