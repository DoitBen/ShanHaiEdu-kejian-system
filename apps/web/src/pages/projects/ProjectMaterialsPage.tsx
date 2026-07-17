import { CheckCircle2, FileText, GripVertical, MoreHorizontal, Plus } from "lucide-react";
import { useState } from "react";
import type { LessonSummary } from "@/entities/project/model";
import { lessons } from "@/shared/data/mockData";
import { reorderItem } from "@/shared/lib/reorderItem";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { IconButton } from "@/shared/ui/IconButton";

export function ProjectMaterialsPage() {
  const [approved, setApproved] = useState(false);
  const [lessonItems, setLessonItems] = useState<LessonSummary[]>(() => [...lessons]);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [reorderMessage, setReorderMessage] = useState("");

  const moveLesson = (from: number, to: number) => {
    if (from === to || to < 0 || to >= lessonItems.length) return;
    setLessonItems((current) => reorderItem(current, from, to));
    setReorderMessage(`已将课时移到第 ${String(to + 1)} 位`);
  };

  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-5 py-8 md:px-10">
      <FocusPageHeader
        description="先确认教材范围和课时安排，教案会在你批准后按课时独立生成。"
        title="教材与课时"
      />

      <section className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid size-12 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
            <FileText aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-semibold text-[var(--sh-ink-strong)]">
              六年级数学上册 · 百分数.pdf
            </h2>
            <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">
              教材第 82—87 页 · 6 页 · 已完成安全扫描与解析
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--sh-success)]">
            <CheckCircle2 aria-hidden="true" className="size-4" />
            可以使用
          </span>
        </div>
        <div className="mt-5 grid gap-4 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-[var(--sh-ink-muted)]">识别知识点</p>
            <p className="mt-1 text-sm font-semibold text-[var(--sh-ink-strong)]">
              百分数的意义与读写
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--sh-ink-muted)]">教材证据</p>
            <p className="mt-1 text-sm font-semibold text-[var(--sh-ink-strong)]">12 处页码引用</p>
          </div>
          <div>
            <p className="text-xs text-[var(--sh-ink-muted)]">建议课时</p>
            <p className="mt-1 text-sm font-semibold text-[var(--sh-ink-strong)]">
              2 课时 · 每课时 40 分钟
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[var(--sh-ink-strong)]">安排课时</h2>
            <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">
              拖动调整顺序，编辑每课时范围；此处不会生成详细教案。
            </p>
          </div>
          <Button
            onClick={() =>
              setLessonItems((current) => [
                ...current,
                {
                  id: `draft-${String(current.length + 1)}`,
                  title: `第 ${String(current.length + 1)} 课时 · 新增课时`,
                  scope: "补充本课的教学目标和练习范围。",
                  duration: 40,
                  planStatus: "draft",
                  introStatus: "review_required",
                  pptStatus: "disabled",
                  videoStatus: "disabled",
                },
              ])
            }
            variant="secondary"
          >
            <Plus aria-hidden="true" />
            增加课时
          </Button>
        </div>
        <div className="mt-4 space-y-3">
          {lessonItems.map((lesson, index) => (
            <article
              className="flex items-start gap-3 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-4 md:p-5"
              key={lesson.id}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null) moveLesson(dragIndex, index);
                setDragIndex(null);
              }}
            >
              <button
                aria-label={`拖动${lesson.title}`}
                className="mt-1 grid size-9 shrink-0 cursor-grab place-items-center rounded-md text-[var(--sh-ink-faint)] hover:bg-[var(--sh-surface-soft)]"
                draggable
                onDragStart={() => setDragIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    moveLesson(index, index - 1);
                  }
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    moveLesson(index, index + 1);
                  }
                }}
                type="button"
              >
                <GripVertical aria-hidden="true" className="size-5" />
              </button>
              <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-[var(--sh-brand-50)] text-sm font-semibold text-[var(--sh-brand-600)]">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <input
                  aria-label="课时名称"
                  className="w-full bg-transparent font-semibold text-[var(--sh-ink-strong)] outline-none focus:rounded focus:bg-[var(--sh-brand-50)]"
                  onChange={(event) =>
                    setLessonItems((current) =>
                      current.map((item) =>
                        item.id === lesson.id ? { ...item, title: event.target.value } : item,
                      ),
                    )
                  }
                  value={lesson.title}
                />
                <textarea
                  aria-label="课时范围"
                  className="mt-2 min-h-16 w-full resize-y rounded-md border-0 bg-[var(--sh-surface-soft)] p-3 text-sm text-[var(--sh-ink-muted)] outline-none focus:ring-1 focus:ring-[var(--sh-brand-300)]"
                  onChange={(event) =>
                    setLessonItems((current) =>
                      current.map((item) =>
                        item.id === lesson.id ? { ...item, scope: event.target.value } : item,
                      ),
                    )
                  }
                  value={lesson.scope}
                />
              </div>
              <IconButton label="更多课时操作">
                <MoreHorizontal aria-hidden="true" />
              </IconButton>
            </article>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">
          {reorderMessage}
        </p>
      </section>

      <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-4 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white/95 p-4 shadow-[var(--sh-shadow-floating)] backdrop-blur">
        <p className="text-sm text-[var(--sh-ink-muted)]">
          {approved
            ? "课时安排已批准，可以进入各课时工作台。"
            : `共 ${String(lessonItems.length)} 课时，批准后系统按课时准备教案和课堂导入方案。`}
        </p>
        <Button disabled={approved} onClick={() => setApproved(true)}>
          {approved ? "课时安排已批准" : "批准课时安排"}
        </Button>
      </div>
    </div>
  );
}
