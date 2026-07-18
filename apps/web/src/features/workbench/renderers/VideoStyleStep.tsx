import { Check, RefreshCw, WandSparkles } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { saveMockDraft, updateMockNodeState, useMockRuntime } from "@/shared/api/mocks/runtime";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import { requiredItem } from "@/shared/lib/requiredItem";

const styles = [
  {
    id: "paper",
    name: "纸艺微缩课堂",
    image: "/assets/creation/video-label-detective.svg",
  },
  {
    id: "clay",
    name: "柔和黏土定格",
    image: "/assets/creation/video-classroom-question.svg",
  },
  {
    id: "clean",
    name: "清透实物插画",
    image: "/assets/creation/juice-observation.svg",
  },
];

function StyleVisual({ style }: { style: (typeof styles)[number] }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)]">
      <img
        alt={`${style.name}视觉参考`}
        className="size-full object-cover"
        decoding="async"
        src={style.image}
      />
    </div>
  );
}

export function VideoStyleStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const draftKey = `project:${projectId}:lesson:${lessonId}:video-style`;
  const saved = runtime.drafts[draftKey]?.value as { selectedId?: string } | undefined;
  const selected =
    styles.find((style) => style.id === saved?.selectedId) ??
    requiredItem(styles, 0, "默认视频风格");
  const approved =
    runtime.nodeStates[`${projectId}:${lessonId}:video-style`]?.status === "approved";
  const [message, setMessage] = useState("");
  const { openContextDrawer } = useWorkbenchUi();
  const selectStyle = (selectedId: string) => {
    saveMockDraft(draftKey, { selectedId }, { lessonId, nodeKey: "video-style", projectId });
    updateMockNodeState(projectId, lessonId, "video-style", {
      status: "review_required",
      title: "确定画面风格",
    });
  };
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button
            disabled={approved}
            onClick={() => {
              saveMockDraft(
                draftKey,
                { selectedId: selected.id },
                { lessonId, nodeKey: "video-style", projectId },
              );
              updateMockNodeState(projectId, lessonId, "video-style", {
                status: "approved",
                title: "确定画面风格",
              });
            }}
            size="lg"
          >
            <Check aria-hidden="true" />
            {approved ? "画面风格已确定" : "采用这个画面风格"}
          </Button>
        }
        description="这张视觉母图只锁定角色、材质、光线和运动语言，不替代具体人物、场景和道具图片。"
        eyebrow="当前要做：确定视频画面风格"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="果汁标签侦探 · 视觉母图"
      />
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_280px]">
        <section className="rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-5 md:p-10">
          <StyleVisual style={selected} />
        </section>
        <aside className="min-w-0">
          <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">3 种画面风格</p>
          <div className="mt-3 flex w-full max-w-full gap-3 overflow-x-auto pb-1 lg:block lg:space-y-3 lg:overflow-visible lg:pb-0">
            {styles.map((style) => (
              <button
                aria-label={`选择${style.name}`}
                aria-pressed={selected.id === style.id}
                className={`w-40 shrink-0 rounded-[var(--sh-radius-sm)] border bg-[var(--sh-surface-elevated)] p-2 text-left lg:w-full ${selected.id === style.id ? "border-[var(--sh-brand-500)]" : "border-[var(--sh-line-subtle)]"}`}
                key={style.id}
                onClick={() => {
                  selectStyle(style.id);
                  setMessage(`已切换到“${style.name}”`);
                }}
                type="button"
              >
                <StyleVisual style={style} />
                <span className="mt-2 block px-1 text-sm font-semibold text-[var(--sh-ink-strong)]">
                  {style.name}
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>
      <div className="mt-5 grid gap-4 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-5 sm:grid-cols-3">
        <div>
          <p className="text-xs text-[var(--sh-ink-muted)]">媒介与材质</p>
          <p className="mt-1 text-sm font-semibold text-[var(--sh-ink-strong)]">{selected.name}</p>
        </div>
        <div>
          <p className="text-xs text-[var(--sh-ink-muted)]">画幅与光线</p>
          <p className="mt-1 text-sm font-semibold text-[var(--sh-ink-strong)]">16:9 · 柔和晨光</p>
        </div>
        <div>
          <p className="text-xs text-[var(--sh-ink-muted)]">禁止形式</p>
          <p className="mt-1 text-sm font-semibold text-[var(--sh-ink-strong)]">
            文字、水印、Logo、风格漂移
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Button onClick={() => openContextDrawer("prompt")} variant="secondary">
          <WandSparkles aria-hidden="true" />
          提出修改
        </Button>
        <Button
          onClick={() => {
            const index = styles.findIndex((style) => style.id === selected.id);
            const next = requiredItem(styles, (index + 1) % styles.length, "下一种视频风格");
            selectStyle(next.id);
            setMessage("已生成并切换到新的画面风格");
          }}
          variant="quiet"
        >
          <RefreshCw aria-hidden="true" />
          重新生成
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
