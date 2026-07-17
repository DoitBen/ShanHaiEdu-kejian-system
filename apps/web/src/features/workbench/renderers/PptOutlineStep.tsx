import { Check, GripVertical, MoreHorizontal, Plus } from "lucide-react";
import { useState } from "react";
import { reorderItem } from "@/shared/lib/reorderItem";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { IconButton } from "@/shared/ui/IconButton";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const initialPages = [
  { id: "cover", title: "封面", task: "建立课题印象", source: "批准教案 · 课题" },
  { id: "life", title: "生活中的百分数", task: "发现百分数信息", source: "教材第 82 页" },
  { id: "grid", title: "百格图里的 37%", task: "用图形表示百分数", source: "教材例 1" },
  { id: "meaning", title: "百分数表示什么", task: "概括百分数的意义", source: "教案 · 探究环节" },
  { id: "fraction", title: "分数与百分数", task: "辨析两种表达的用途", source: "教案 · 重难点" },
  { id: "practice", title: "我会判断", task: "用反例巩固概念边界", source: "教材练一练" },
  { id: "summary", title: "课堂回望", task: "总结百分数的核心关系", source: "教案 · 课堂总结" },
];

export function PptOutlineStep() {
  const [approved, setApproved] = useState(false);
  const [pages, setPages] = useState(initialPages);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [reorderMessage, setReorderMessage] = useState("");
  const movePage = (from: number, to: number) => {
    if (from === to || to < 0 || to >= pages.length) return;
    setPages((current) => reorderItem(current, from, to));
    setReorderMessage(`已将页面移到第 ${String(to + 1)} 位`);
  };
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button disabled={approved} onClick={() => setApproved(true)} size="lg">
            <Check aria-hidden="true" />
            {approved ? "页面安排已确认" : "确认页面安排"}
          </Button>
        }
        description="每页只承担一个教学任务。调整顺序时，请留意教材知识和例题的先后关系。"
        eyebrow="当前要做：确认 PPT 页面安排"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="7 页课堂课件"
      />
      <div className="mt-6 space-y-3">
        {pages.map((page, index) => (
          <article
            className="flex items-center gap-3 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-4"
            key={page.id}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (dragIndex !== null) movePage(dragIndex, index);
              setDragIndex(null);
            }}
          >
            <button
              aria-label={`拖动第 ${String(index + 1)} 页 ${page.title}`}
              className="grid size-9 shrink-0 cursor-grab place-items-center rounded-md text-[var(--sh-ink-faint)] hover:bg-[var(--sh-surface-soft)]"
              draggable
              onDragStart={() => setDragIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowUp") {
                  event.preventDefault();
                  movePage(index, index - 1);
                }
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  movePage(index, index + 1);
                }
              }}
              type="button"
            >
              <GripVertical aria-hidden="true" className="size-5" />
            </button>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--sh-brand-50)] text-sm font-semibold text-[var(--sh-brand-600)]">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <input
                aria-label={`第 ${String(index + 1)} 页标题`}
                className="w-full bg-transparent font-semibold text-[var(--sh-ink-strong)] outline-none focus:rounded focus:bg-[var(--sh-brand-50)]"
                onChange={(event) =>
                  setPages((current) =>
                    current.map((item) =>
                      item.id === page.id ? { ...item, title: event.target.value } : item,
                    ),
                  )
                }
                value={page.title}
              />
              <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">唯一教学任务：{page.task}</p>
            </div>
            <span className="hidden rounded-full bg-[var(--sh-surface-soft)] px-3 py-1 text-xs text-[var(--sh-ink-muted)] md:block">
              {page.source}
            </span>
            <IconButton label="更多页面操作">
              <MoreHorizontal aria-hidden="true" />
            </IconButton>
          </article>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {reorderMessage}
      </p>
      <button
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] text-sm font-semibold text-[var(--sh-brand-600)] hover:border-[var(--sh-brand-300)] hover:bg-[var(--sh-brand-50)]"
        onClick={() =>
          setPages((current) => [
            ...current,
            {
              id: `page-${String(current.length + 1)}`,
              title: `新页面 ${String(current.length + 1)}`,
              task: "补充一个课堂任务",
              source: "待补充",
            },
          ])
        }
        type="button"
      >
        <Plus aria-hidden="true" className="size-4" />
        增加一页
      </button>
    </div>
  );
}
