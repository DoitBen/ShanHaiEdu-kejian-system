import {
  CheckCircle2,
  Download,
  FileArchive,
  FileText,
  Presentation,
  Subtitles,
  Video,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const files = [
  {
    name: "认识百分数_教案.docx",
    detail: "含课堂导入设计附录 · 2.4 MB",
    icon: FileText,
    status: "approved" as const,
  },
  {
    name: "认识百分数_教案.pdf",
    detail: "含课堂导入设计附录 · 3.1 MB",
    icon: FileText,
    status: "approved" as const,
  },
  {
    name: "认识百分数_课堂课件.pptx",
    detail: "7 页 · 关键文字和数学图形可编辑 · 18.6 MB",
    icon: Presentation,
    status: "review_required" as const,
  },
  {
    name: "果汁标签侦探.mp4",
    detail: "00:55 · 1080p · 42.8 MB",
    icon: Video,
    status: "running" as const,
  },
  {
    name: "果汁标签侦探_字幕.srt",
    detail: "中文字幕 · 4 KB",
    icon: Subtitles,
    status: "not_ready" as const,
  },
  {
    name: "质量报告.pdf",
    detail: "教学、技术与视觉检查",
    icon: CheckCircle2,
    status: "not_ready" as const,
  },
];

export function DeliveryPage() {
  const [preparing, setPreparing] = useState(false);
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-8 md:px-10">
      <FocusPageHeader
        action={
          <Button disabled={preparing} onClick={() => setPreparing(true)} size="lg">
            <FileArchive aria-hidden="true" />
            {preparing ? "正在准备交付包" : "准备完整交付包"}
          </Button>
        }
        description="交付只包含已启用分支的当前批准版本，不包含中间候选和失败结果。"
        title="项目交付"
      />
      <div className="mt-6 rounded-[var(--sh-radius-sm)] border border-[var(--sh-warning)]/30 bg-[var(--sh-warning-soft)] p-4 text-sm text-[var(--sh-ink-default)]">
        PPT
        正在等待最终确认，课堂导入视频正在合成。教案可以先单独下载，完整交付包将在所有已启用分支通过后开放。
      </div>
      <div className="mt-6 divide-y divide-[var(--sh-line-subtle)] rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white px-5">
        {files.map(({ detail, icon: Icon, name, status }) => (
          <div className="flex flex-wrap items-center gap-4 py-5" key={name}>
            <span className="grid size-11 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[var(--sh-ink-strong)]">{name}</p>
              <p className="mt-1 text-xs text-[var(--sh-ink-muted)]">{detail}</p>
            </div>
            <StatusBadge status={status} />
            <Button disabled={status !== "approved"} size="sm" variant="secondary">
              <Download aria-hidden="true" />
              下载
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
