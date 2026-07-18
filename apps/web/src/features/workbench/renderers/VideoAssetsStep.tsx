import { ArrowRight, CheckCircle2, Image, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { WorkbenchPageFrame } from "@/features/workbench/components/WorkbenchPageFrame";
import { saveMockDraft } from "@/shared/api/mocks/runtime";
import { Button, buttonVariants } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const assets = [
  ["人物", "观察标签的六年级学生", "已准备"],
  ["场景", "自然光下的木质桌面", "已准备"],
  ["道具", "三瓶不同标签的果汁", "需要生成"],
  ["镜头关键帧", "三张完整标签并排", "需要生成"],
];

export function VideoAssetsStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const [message, setMessage] = useState("");
  const { openContextDrawer } = useWorkbenchUi();
  return (
    <WorkbenchPageFrame>
      <FocusPageHeader
        action={
          <Link
            className={buttonVariants({ size: "lg" })}
            to={`/app/creation/batches/video-assets-${projectId}?sourceProjectId=${encodeURIComponent(projectId)}&lessonId=${encodeURIComponent(lessonId)}`}
          >
            去图片创作台
            <ArrowRight aria-hidden="true" />
          </Link>
        }
        eyebrow="当前要做：准备视频所需图片"
        hideEyebrow
        status={<StatusBadge status="ready" />}
        title="需要生成 4 类图片资产"
      />
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {assets.map(([type, title, status], index) => (
          <article
            className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-4"
            key={title}
          >
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
                <Image aria-hidden="true" className="size-5" />
              </span>
              {status === "已准备" ? (
                <span className="flex items-center gap-1 text-xs font-semibold text-[var(--sh-success)]">
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                  {status}
                </span>
              ) : (
                <StatusBadge status="ready" />
              )}
            </div>
            <p className="mt-4 text-xs font-semibold text-[var(--sh-brand-600)]">{type}</p>
            <h2 className="mt-1 font-semibold text-[var(--sh-ink-strong)]">{title}</h2>
            <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
              来源：故事节拍 {Math.min(index + 1, 5)} · 使用统一画面风格
            </p>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          onClick={() => {
            saveMockDraft(
              `project:${projectId}:lesson:${lessonId}:video-assets-check`,
              { checkedAt: new Date().toISOString(), ready: 2, required: 2 },
              { lessonId, nodeKey: "video-assets", projectId },
            );
            setMessage("资产清单已重新检查：2 类已准备，2 类等待生成。");
          }}
          variant="secondary"
        >
          <RefreshCw aria-hidden="true" />
          重新检查资产清单
        </Button>
        <Button onClick={() => openContextDrawer("checks")} variant="quiet">
          检查待生成内容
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
