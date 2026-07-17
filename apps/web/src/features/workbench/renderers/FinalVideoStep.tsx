import { Check, Download, FileCheck2, Music, Subtitles, Volume2 } from "lucide-react";
import { useState } from "react";
import { VideoScenePreview } from "@/features/home/components/VideoScenePreview";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

export function FinalVideoStep() {
  const [approved, setApproved] = useState(false);
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button disabled={approved} onClick={() => setApproved(true)} size="lg">
            <Check aria-hidden="true" />
            {approved ? "成片已确认" : "确认成片"}
          </Button>
        }
        description="5 个已采用片段、旁白、音乐和字幕已按时间线合成，结尾停在课堂首问。"
        eyebrow="当前要做：检查课堂导入视频成片"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="果汁标签侦探 · 00:55"
      />
      <div className="mt-6 rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-player)] p-4 md:p-8">
        <VideoScenePreview />
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-4">
        {[
          [FileCheck2, "技术检查", "画幅、编码、音量通过"],
          [Volume2, "旁白", "3 段 · 数学读法通过"],
          [Music, "音乐与音效", "音量平衡通过"],
          [Subtitles, "字幕", "可读时长与断句通过"],
        ].map(([Icon, title, detail]) => {
          const Comp = Icon as typeof FileCheck2;
          return (
            <div
              className="rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-white p-4"
              key={String(title)}
            >
              <Comp aria-hidden="true" className="size-5 text-[var(--sh-success)]" />
              <p className="mt-3 text-sm font-semibold text-[var(--sh-ink-strong)]">
                {String(title)}
              </p>
              <p className="mt-1 text-xs text-[var(--sh-ink-muted)]">{String(detail)}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant="secondary">
          <Download aria-hidden="true" />
          下载预览
        </Button>
        <Button variant="quiet">查看质量报告</Button>
        <Button variant="quiet">重新合成</Button>
      </div>
    </div>
  );
}
