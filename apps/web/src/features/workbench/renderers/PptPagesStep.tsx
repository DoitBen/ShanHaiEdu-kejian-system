import { Check, Image, LayoutTemplate, MoreHorizontal, Plus, Replace, Type } from "lucide-react";
import { useState } from "react";
import { PercentSlidePreview } from "@/features/home/components/PercentSlidePreview";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { IconButton } from "@/shared/ui/IconButton";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const pageLabels = [
  "封面",
  "生活中的百分数",
  "百格图里的 37%",
  "百分数表示什么",
  "分数与百分数",
  "我会判断",
  "课堂回望",
];

export function PptPagesStep() {
  const [page, setPage] = useState(2);
  const [approved, setApproved] = useState(false);
  const { openContextDrawer } = useWorkbenchUi();
  return (
    <div className="min-h-full px-3 py-5 md:px-5">
      <FocusPageHeader
        action={
          <Button disabled={approved} onClick={() => setApproved(true)}>
            <Check aria-hidden="true" />
            {approved ? "整套 PPT 已确认" : "确认整套 PPT"}
          </Button>
        }
        description="直接修改文字、数学图形和图片。正文页始终保持纯白背景。"
        eyebrow="当前要做：检查并修改 PPT 正文"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="认识百分数 · 7 页"
      />
      <div className="mt-5 grid min-h-[620px] gap-4 lg:grid-cols-[180px_minmax(0,1fr)]">
        <aside className="hidden space-y-2 overflow-y-auto lg:block">
          {pageLabels.map((label, index) => (
            <button
              aria-pressed={page === index}
              className={`w-full rounded-[var(--sh-radius-sm)] border p-2 text-left ${page === index ? "border-[var(--sh-brand-500)] bg-[var(--sh-brand-50)]" : "border-[var(--sh-line-subtle)] bg-white"}`}
              key={label}
              onClick={() => setPage(index)}
              type="button"
            >
              <div className="aspect-video rounded bg-white p-2 shadow-sm">
                <div className="h-1.5 w-1/2 rounded bg-[var(--sh-brand-300)]" />
                <div className="mt-2 grid grid-cols-5 gap-px">
                  {Array.from({ length: 20 }, (_, cell) => (
                    <span
                      className={`aspect-square ${cell < index * 3 ? "bg-[var(--sh-warning)]" : "bg-[var(--sh-brand-50)]"}`}
                      key={cell}
                    />
                  ))}
                </div>
              </div>
              <span className="mt-1.5 block truncate px-1 text-xs font-medium text-[var(--sh-ink-default)]">
                {index + 1}. {label}
              </span>
            </button>
          ))}
        </aside>
        <section className="flex min-w-0 flex-col">
          <div className="mb-3 flex flex-wrap items-center gap-1 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-white p-1.5">
            <IconButton label="画布设置" onClick={() => openContextDrawer("checks")}>
              <LayoutTemplate aria-hidden="true" />
            </IconButton>
            <IconButton label="替换主视觉">
              <Image aria-hidden="true" />
            </IconButton>
            <IconButton label="文字设置">
              <Type aria-hidden="true" />
            </IconButton>
            <Button size="sm" variant="quiet">
              <Replace aria-hidden="true" />
              重新生成本页
            </Button>
            <span className="ml-auto text-xs text-[var(--sh-success)]">第 {page + 1} 页已保存</span>
            <IconButton label="更多页面操作">
              <MoreHorizontal aria-hidden="true" />
            </IconButton>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-4 md:p-8">
            <div className="w-full max-w-5xl">
              {page === 0 ? (
                <div className="aspect-video rounded-[var(--sh-radius-sm)] bg-[var(--sh-art-navy)] p-[8%] text-white shadow-[var(--sh-shadow-floating)]">
                  <p className="text-sm opacity-70">六年级数学</p>
                  <h2
                    contentEditable
                    suppressContentEditableWarning
                    className="mt-3 text-4xl font-bold outline-none focus:bg-white/10"
                  >
                    认识百分数
                  </h2>
                  <p
                    contentEditable
                    suppressContentEditableWarning
                    className="mt-4 text-base opacity-80 outline-none focus:bg-white/10"
                  >
                    从生活中的数据，看见整体与部分
                  </p>
                </div>
              ) : page === 2 ? (
                <PercentSlidePreview />
              ) : (
                <div className="relative aspect-video rounded-[var(--sh-radius-sm)] bg-white p-[7%] shadow-[var(--sh-shadow-floating)]">
                  <p className="text-sm font-semibold text-[var(--sh-brand-600)]">
                    {pageLabels[page]}
                  </p>
                  <h2
                    contentEditable
                    suppressContentEditableWarning
                    className="mt-4 max-w-[60%] text-3xl font-bold text-[var(--sh-ink-strong)] outline-none focus:bg-[var(--sh-brand-50)]"
                  >
                    百分数表示一个数是另一个数的百分之几
                  </h2>
                  <div className="absolute bottom-[12%] right-[8%] grid w-[32%] grid-cols-10 gap-0.5">
                    {Array.from({ length: 100 }, (_, index) => (
                      <span
                        className={`aspect-square ${index < 37 ? "bg-[var(--sh-warning)]" : "bg-[var(--sh-brand-50)]"}`}
                        key={index}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <button
            className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] text-sm font-semibold text-[var(--sh-brand-600)] lg:hidden"
            type="button"
          >
            <Plus aria-hidden="true" className="size-4" />
            选择其他页面
          </button>
        </section>
      </div>
    </div>
  );
}
