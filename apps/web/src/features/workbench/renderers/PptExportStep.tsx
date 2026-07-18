import { Check, Download, PencilLine, Presentation } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PercentSlidePreview } from "@/features/home/components/PercentSlidePreview";
import { useMockRuntime } from "@/shared/api/mocks/runtime";
import { downloadExampleFile } from "@/shared/lib/downloadExampleFile";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const pageTitles = [
  "认识百分数",
  "生活中的百分数",
  "百格图里的 37%",
  "百分数表示什么",
  "百分数和分数",
  "课堂练习",
  "课堂回望",
];

function buildPptPreview() {
  const pages = pageTitles
    .map(
      (title, index) =>
        `<section><span>第 ${String(index + 1)} 页</span><h1>${title}</h1><p>${index === 0 ? "从一杯果汁开始，读懂整体与部分。" : "本页围绕一个课堂任务展开，文字与图示保持清晰。"}</p></section>`,
    )
    .join("");
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>认识百分数</title><style>body{margin:0;padding:32px;background:#fff9f2;color:#6b5344;font-family:Inter,"PingFang SC","Microsoft YaHei",sans-serif}section{box-sizing:border-box;aspect-ratio:16/9;max-width:960px;margin:0 auto 32px;padding:9%;border:1px solid #e8dcce;border-radius:16px;background:#fff;box-shadow:0 8px 24px rgba(166,139,110,.15)}span{color:#8b7355;font-size:14px}h1{margin:16px 0 12px;font-size:42px}p{font-size:20px;line-height:1.8}</style>${pages}</html>`;
}

export function PptExportStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const pagesPath = `/app/projects/${projectId}/lessons/${lessonId}/work/ppt-pages`;
  const approved = runtime.nodeStates[`${projectId}:${lessonId}:ppt-pages`]?.status === "approved";
  const checks = approved
    ? ["7 页课堂内容已确认", "16:9 画幅适合教室大屏", "标题与正文仍可继续编辑"]
    : ["7 页页面顺序已经安排", "正文还需要你确认", "确认后可下载完整的 7 页预览"];

  return (
    <div className="mx-auto max-w-6xl px-5 py-7 md:px-8">
      <FocusPageHeader
        action={
          approved ? (
            <Button
              onClick={() =>
                downloadExampleFile(
                  "认识百分数_课堂课件预览.html",
                  buildPptPreview(),
                  "text/html;charset=utf-8",
                )
              }
              size="lg"
            >
              <Download aria-hidden="true" />
              下载课件预览
            </Button>
          ) : (
            <Button asChild size="lg">
              <Link to={pagesPath}>
                <PencilLine aria-hidden="true" />
                去确认 PPT 正文
              </Link>
            </Button>
          )
        }
        description={
          approved
            ? "最后看一眼封面、正文和课堂顺序，确认后即可带进教室。"
            : "页面已经排好，先确认正文内容，再下载完整课件预览。"
        }
        eyebrow="最后一步 · 带走课堂作品"
        status={<StatusBadge status={approved ? "ready" : "review_required"} />}
        title={approved ? "导出认识百分数课件" : "确认正文后再导出课件"}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="relative overflow-hidden rounded-[var(--sh-radius-lg)] bg-[var(--sh-surface-stage)] p-5 shadow-[var(--sh-shadow-card)] md:p-6">
          <div className="absolute inset-x-[13%] bottom-[7%] top-[15%] rotate-[3deg] rounded-[var(--sh-radius-md)] bg-[var(--sh-accent-rose-soft)] shadow-[var(--sh-shadow-card)]" />
          <div className="absolute inset-x-[10%] bottom-[10%] top-[10%] -rotate-[2deg] rounded-[var(--sh-radius-md)] bg-[var(--sh-brand-100)] shadow-[var(--sh-shadow-card)]" />
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[var(--sh-radius-md)] border-[7px] border-[var(--sh-artifact-paper)] bg-[var(--sh-artifact-paper)] shadow-[var(--sh-shadow-modal)]">
            <PercentSlidePreview variant={0} />
          </div>
          <div className="relative mx-auto mt-4 flex max-w-3xl items-center justify-between gap-3 rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-elevated)]/94 px-4 py-3 shadow-[var(--sh-shadow-card)] backdrop-blur-sm">
            <span className="flex items-center gap-2 text-sm font-medium text-[var(--sh-ink-strong)]">
              <Presentation aria-hidden="true" className="size-4 text-[var(--sh-brand-700)]" />
              认识百分数 · 7 页
            </span>
            <span className="text-xs text-[var(--sh-ink-muted)]">封面 + 5 页正文 + 课堂回望</span>
          </div>
        </section>

        <aside className="h-fit rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-elevated)] p-5 shadow-[var(--sh-shadow-card)]">
          <p className="text-xs font-medium text-[var(--sh-brand-600)]">课前确认</p>
          <h2 className="mt-1 text-lg font-semibold">
            {approved ? "这套课件已准备好" : "还差最后一次正文确认"}
          </h2>
          <ul className="mt-5 space-y-3">
            {checks.map((item) => (
              <li
                className="flex items-start gap-3 text-sm text-[var(--sh-ink-default)]"
                key={item}
              >
                <span
                  className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${approved ? "bg-[var(--sh-success-soft)] text-[var(--sh-success-strong)]" : "bg-[var(--sh-warning-soft)] text-[var(--sh-warning)]"}`}
                >
                  <Check aria-hidden="true" className="size-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] p-3 text-sm leading-6">
            <strong className="text-[var(--sh-brand-700)]">接下来：</strong>
            {approved
              ? "下载预览后检查播放效果；需要改字时，返回正文继续调整。"
              : "先确认正文的文字和页面顺序，确认完成后这里会开放下载。"}
          </div>
          <Button asChild className="mt-4 w-full" variant="secondary">
            <Link to={pagesPath}>
              <PencilLine aria-hidden="true" />
              {approved ? "返回修改正文" : "去确认正文"}
            </Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
