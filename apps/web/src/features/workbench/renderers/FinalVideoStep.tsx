import { Check, Download, FileCheck2, Music, PencilLine, Subtitles, Volume2 } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { VideoScenePreview } from "@/features/home/components/VideoScenePreview";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { WorkbenchPageFrame } from "@/features/workbench/components/WorkbenchPageFrame";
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
    <WorkbenchPageFrame>
      <FocusPageHeader
        action={
          approved ? (
            <Button
              onClick={() =>
                updateMockNodeState(projectId, lessonId, "final-video", {
                  status: "review_required",
                  title: "合成完整视频",
                })
              }
              size="md"
              variant="secondary"
            >
              <PencilLine aria-hidden="true" />
              重新检查
            </Button>
          ) : (
            <Button
              onClick={() =>
                updateMockNodeState(projectId, lessonId, "final-video", {
                  status: "approved",
                  title: "合成完整视频",
                })
              }
              size="md"
            >
              <Check aria-hidden="true" />
              确认成片
            </Button>
          )
        }
        eyebrow="当前要做：检查课堂导入视频成片"
        hideEyebrow
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="果汁标签侦探 · 00:55"
      />
      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="flex items-center justify-center rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-player)] p-3 md:p-4 lg:max-h-[calc(100dvh-270px)]">
          <div
            className="w-full max-w-[min(960px,max(280px,calc((100dvh-302px)*1.7778)))]"
            data-testid="final-video-preview"
          >
            <VideoScenePreview />
          </div>
        </section>
        <aside className="grid content-start gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {[
            [FileCheck2, "技术检查", "画幅、编码、音量通过"],
            [Volume2, "旁白", "3 段 · 数学读法通过"],
            [Music, "音乐与音效", "音量平衡通过"],
            [Subtitles, "字幕", "可读时长与断句通过"],
          ].map(([Icon, title, detail]) => {
            const Comp = Icon as typeof FileCheck2;
            return (
              <div
                className="flex items-start gap-3 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-3"
                key={String(title)}
              >
                <Comp
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[var(--sh-success)]"
                />
                <div>
                  <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">
                    {String(title)}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--sh-ink-muted)]">{String(detail)}</p>
                </div>
              </div>
            );
          })}
        </aside>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          onClick={() =>
            downloadExampleFile(
              "果汁标签侦探_预览说明.txt",
              "课堂导入视频预览\n时长：00:55\n画幅：16:9\n包含旁白、音乐与字幕检查结果。",
            )
          }
          size="sm"
          variant="secondary"
        >
          <Download aria-hidden="true" />
          下载预览说明
        </Button>
        <Button onClick={() => openContextDrawer("checks")} size="sm" variant="quiet">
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
            setMessage("重新合成已开始，可在处理进度中查看。");
          }}
          size="sm"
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
    </WorkbenchPageFrame>
  );
}
