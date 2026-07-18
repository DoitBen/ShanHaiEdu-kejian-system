import { Check, Download, FileCheck2, Music, Subtitles, Volume2 } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { VideoScenePreview } from "@/features/home/components/VideoScenePreview";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import {
  createMockTask,
  saveMockDraft,
  updateMockNodeState,
  useMockRuntime,
} from "@/shared/api/mocks/runtime";
import { downloadExampleFile } from "@/shared/lib/downloadExampleFile";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

export function FinalVideoStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const approved =
    runtime.nodeStates[`${projectId}:${lessonId}:final-video`]?.status === "approved";
  const [message, setMessage] = useState("");
  const { openContextDrawer } = useWorkbenchUi();
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button
            disabled={approved}
            onClick={() =>
              updateMockNodeState(projectId, lessonId, "final-video", {
                status: "approved",
                title: "合成完整视频",
              })
            }
            size="lg"
          >
            <Check aria-hidden="true" />
            {approved ? "成片已确认" : "确认成片"}
          </Button>
        }
        description="5 个已采用片段、旁白、音乐和字幕已按时间线合成，结尾停在课堂首问。"
        eyebrow="当前要做：检查课堂导入视频成片"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="果汁标签侦探 · 00:55"
      />
      <div className="mt-6 rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-player)] p-4 md:p-6">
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
              className="rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-4"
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
        <Button
          onClick={() =>
            downloadExampleFile(
              "果汁标签侦探_预览说明.txt",
              "课堂导入视频预览\n时长：00:55\n画幅：16:9\n包含旁白、音乐与字幕检查结果。",
            )
          }
          variant="secondary"
        >
          <Download aria-hidden="true" />
          下载预览说明
        </Button>
        <Button onClick={() => openContextDrawer("checks")} variant="quiet">
          查看质量报告
        </Button>
        <Button
          onClick={() => {
            const task = createMockTask({
              detail: "正在重新合成旁白、字幕和已采用片段",
              node_run_id: null,
              progress: 18,
              project_id: projectId,
              stage: "合成声音与字幕",
              status: "running",
              title: "课堂导入视频重新合成",
            });
            saveMockDraft(
              `project:${projectId}:lesson:${lessonId}:final-video-task`,
              { taskId: task.id },
              { lessonId, nodeKey: "final-video", projectId },
            );
            updateMockNodeState(projectId, lessonId, "final-video", {
              status: "running",
              title: "合成完整视频",
            });
            setMessage("重新合成任务已加入任务中心。");
          }}
          variant="quiet"
        >
          重新合成
        </Button>
      </div>
      {message ? (
        <p className="mt-3 text-sm font-medium text-[var(--sh-success)]" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
