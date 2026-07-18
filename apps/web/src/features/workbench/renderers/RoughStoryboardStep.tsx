import { Check, Clock3, GripVertical, Image, Plus } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { WorkbenchPageFrame } from "@/features/workbench/components/WorkbenchPageFrame";
import { saveMockDraft, updateMockNodeState, useMockRuntime } from "@/shared/api/mocks/runtime";
import { reorderItem } from "@/shared/lib/reorderItem";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const beats = [
  {
    time: "0—8 秒",
    title: "三瓶果汁进入画面",
    event: "同样大小的三瓶果汁依次落在桌面，建立比较对象。",
    assets: "桌面场景、三瓶果汁",
  },
  {
    time: "8—18 秒",
    title: "发现不同标签",
    event: "镜头依次靠近三张不完整标签，人物观察数字差异。",
    assets: "果汁标签、人物手部",
  },
  {
    time: "18—30 秒",
    title: "数字带来误导",
    event: "人物先按数字大小排序，又发现每瓶总容量不同。",
    assets: "数字卡、容量标记",
  },
  {
    time: "30—43 秒",
    title: "补齐比较信息",
    event: "完整标签并排出现，部分与整体信息同时可见。",
    assets: "三张完整标签",
  },
  {
    time: "43—55 秒",
    title: "停在课堂首问",
    event: "人物停下选择，镜头定格，留下公平比较的问题。",
    assets: "定格画面、课堂首问",
  },
];

export function RoughStoryboardStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const draftKey = `project:${projectId}:lesson:${lessonId}:rough-storyboard`;
  const stored = runtime.drafts[draftKey]?.value as
    { approved?: boolean; items?: typeof beats } | undefined;
  const [approved, setApproved] = useState(stored?.approved === true);
  const [items, setItems] = useState(() =>
    Array.isArray(stored?.items) && stored.items.length > 0 ? stored.items : beats,
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [reorderMessage, setReorderMessage] = useState("");
  const persist = (nextItems: typeof beats, nextApproved: boolean) => {
    setItems(nextItems);
    setApproved(nextApproved);
    saveMockDraft(
      draftKey,
      { approved: nextApproved, items: nextItems },
      { lessonId, nodeKey: "rough-storyboard", projectId },
    );
    updateMockNodeState(projectId, lessonId, "rough-storyboard", {
      status: nextApproved ? "approved" : "review_required",
      title: "安排故事镜头",
    });
  };
  const moveBeat = (from: number, to: number) => {
    if (from === to || to < 0 || to >= items.length) return;
    persist(reorderItem(items, from, to), false);
    setReorderMessage(`已将故事节拍移到第 ${String(to + 1)} 位`);
  };
  return (
    <WorkbenchPageFrame width="wide">
      <FocusPageHeader
        action={
          <Button disabled={approved} onClick={() => persist(items, true)} size="lg">
            <Check aria-hidden="true" />
            {approved ? "故事镜头已确认" : "确认故事镜头"}
          </Button>
        }
        eyebrow="当前要做：安排故事镜头"
        hideEyebrow
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title={`${String(items.length)} 个故事节拍 · 55 秒`}
      />
      <div className="mt-4 pb-4">
        <div className="grid items-stretch gap-3 md:grid-cols-2 xl:grid-cols-5">
          {items.map((beat, index) => (
            <article
              className="relative flex min-w-0 flex-col rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-3"
              key={beat.title}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null) moveBeat(dragIndex, index);
                setDragIndex(null);
              }}
            >
              <div className="absolute -left-2 top-5 grid size-6 place-items-center rounded-full bg-[var(--sh-brand-700)] text-xs font-bold text-white">
                {index + 1}
              </div>
              <button
                aria-label={`拖动${beat.title}；也可使用左右方向键移动`}
                className="ml-auto grid size-9 place-items-center rounded-md text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)] hover:text-[var(--sh-ink-strong)]"
                draggable
                onDragStart={() => setDragIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    moveBeat(index, index - 1);
                  }
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    moveBeat(index, index + 1);
                  }
                }}
                type="button"
              >
                <GripVertical aria-hidden="true" className="size-4" />
              </button>
              <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-[var(--sh-brand-600)]">
                <Clock3 aria-hidden="true" className="size-3.5" />
                {beat.time}
              </p>
              <h2 className="mt-3 font-semibold text-[var(--sh-ink-strong)]">{beat.title}</h2>
              <textarea
                aria-label={`${beat.title}主要事件`}
                className="mt-3 min-h-20 flex-1 resize-none rounded-[var(--sh-radius-sm)] border border-transparent bg-[var(--sh-surface-soft)] p-2 text-sm leading-5 outline-none focus:border-[var(--sh-brand-500)] focus:bg-[var(--sh-surface-elevated)]"
                onChange={(event) =>
                  persist(
                    items.map((item, itemIndex) =>
                      itemIndex === index ? { ...item, event: event.target.value } : item,
                    ),
                    false,
                  )
                }
                value={beat.event}
              />
              <p className="mt-3 flex items-start gap-1.5 text-xs leading-5 text-[var(--sh-ink-muted)]">
                <Image aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                {beat.assets}
              </p>
            </article>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {reorderMessage}
      </p>
      <button
        className="inline-flex min-h-11 items-center gap-2 rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] px-4 text-sm font-semibold text-[var(--sh-brand-600)] hover:bg-[var(--sh-brand-50)]"
        onClick={() =>
          persist(
            [
              ...items,
              {
                time: "待安排",
                title: `新增故事节拍 ${String(items.length + 1)}`,
                event: "补充这个节拍中可被观察到的主要事件。",
                assets: "待补充资产",
              },
            ],
            false,
          )
        }
        type="button"
      >
        <Plus aria-hidden="true" className="size-4" />
        增加故事节拍
      </button>
    </WorkbenchPageFrame>
  );
}
