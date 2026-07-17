import { Check, ChevronLeft, CircleAlert, PackageOpen, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
import { SaveToProjectDialog } from "@/features/save-to-project/SaveToProjectDialog";
import { Button } from "@/shared/ui/Button";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import { requiredItem } from "@/shared/lib/requiredItem";

const batchItems = [
  { title: "观察标签的学生", detail: "人物设定", status: "approved" as const },
  { title: "自然光木质桌面", detail: "无人物场景", status: "approved" as const },
  { title: "三瓶不同标签的果汁", detail: "道具单体", status: "review_required" as const },
  { title: "三张标签并排", detail: "镜头关键帧", status: "failed" as const },
];

export function CreationBatchPage() {
  const [selected, setSelected] = useState(2);
  const [adopted, setAdopted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const item = batchItems[selected] ?? requiredItem(batchItems, 0, "默认创作任务");
  return (
    <div className="flex min-h-[calc(100vh-var(--sh-topbar-height))] flex-col bg-[var(--sh-surface-canvas)]">
      <header className="flex min-h-16 items-center gap-3 border-b border-[var(--sh-line-subtle)] bg-white px-4">
        <Link
          aria-label="返回创作中心"
          className="inline-grid size-10 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)]"
          to="/app/creation"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Link>
        <div>
          <p className="text-xs text-[var(--sh-ink-muted)]">项目送来的待生成内容</p>
          <h1 className="font-semibold text-[var(--sh-ink-strong)]">果汁标签侦探 · 视频图片资产</h1>
        </div>
        <span className="ml-auto hidden text-xs text-[var(--sh-ink-muted)] sm:block">
          来源：认识百分数 · 第 1 课时
        </span>
        <Button disabled={!adopted || saved} onClick={() => setSaveOpen(true)}>
          {saved ? "已保存到项目" : "保存到项目"}
        </Button>
      </header>
      <div className="grid min-h-0 flex-1 md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="border-r border-[var(--sh-line-subtle)] bg-white p-3">
          <div className="mb-3 flex items-center gap-2 px-2 py-1">
            <PackageOpen aria-hidden="true" className="size-4 text-[var(--sh-brand-600)]" />
            <span className="text-sm font-semibold">4 项待生成内容</span>
          </div>
          <div className="space-y-2">
            {batchItems.map((batchItem, index) => (
              <button
                aria-pressed={selected === index}
                className={`w-full rounded-[var(--sh-radius-sm)] border p-3 text-left ${selected === index ? "border-[var(--sh-brand-500)] bg-[var(--sh-brand-50)]" : "border-[var(--sh-line-subtle)]"}`}
                key={batchItem.title}
                onClick={() => {
                  setSelected(index);
                  setAdopted(batchItem.status === "approved");
                  setSaved(false);
                }}
                type="button"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">
                    {batchItem.title}
                  </span>
                  <StatusBadge status={batchItem.status} />
                </div>
                <span className="mt-1 block text-xs text-[var(--sh-ink-muted)]">
                  {batchItem.detail}
                </span>
              </button>
            ))}
          </div>
        </aside>
        <main className="min-w-0 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--sh-brand-600)]">{item.detail}</p>
                <h2 className="mt-1 text-2xl font-bold text-[var(--sh-ink-strong)]">
                  {item.title}
                </h2>
              </div>
              <StatusBadge status={item.status} />
            </div>
            {item.status === "failed" ? (
              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-[var(--sh-radius-sm)] bg-[var(--sh-danger-soft)] p-4 text-sm">
                <CircleAlert aria-hidden="true" className="size-5 text-[var(--sh-danger)]" />
                <span className="flex-1 text-[var(--sh-ink-default)]">
                  画面检查未通过：三张标签粘连。只重试这一项，不影响其他图片。
                </span>
                <Button size="sm" variant="secondary">
                  <RefreshCw aria-hidden="true" />
                  重试这一项
                </Button>
              </div>
            ) : null}
            <div className="mt-5 rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-5 md:p-8">
              <div className="mx-auto max-w-2xl">
                <CreativeResultVisual type="image" variant={selected % 3} />
              </div>
            </div>
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {[0, 1, 2].map((candidate) => (
                <button
                  className={`w-28 shrink-0 rounded-[var(--sh-radius-sm)] border bg-white p-2 ${candidate === 0 ? "border-[var(--sh-brand-500)]" : "border-[var(--sh-line-subtle)]"}`}
                  key={candidate}
                  type="button"
                >
                  <CreativeResultVisual type="image" variant={candidate} />
                  <span className="mt-1 block text-xs font-semibold">候选 {candidate + 1}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                disabled={item.status === "failed" || adopted}
                onClick={() => setAdopted(true)}
                size="lg"
              >
                <Check aria-hidden="true" />
                {adopted ? "已采用这个结果" : "采用这个结果"}
              </Button>
              <Button variant="secondary">提出修改</Button>
              <Button variant="quiet">查看完整生成指令</Button>
            </div>
            {saved ? (
              <p className="mt-5 rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)] p-4 text-sm font-semibold text-[var(--sh-success)]">
                已保存到来源项目的对应位置，未采用候选不会进入素材与成果。
              </p>
            ) : null}
          </div>
        </main>
      </div>
      <SaveToProjectDialog
        onOpenChange={setSaveOpen}
        onSaved={() => setSaved(true)}
        open={saveOpen}
        sourceProject
      />
    </div>
  );
}
