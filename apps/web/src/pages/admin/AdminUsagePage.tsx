import { AlertTriangle, CircleDollarSign, Clock3, ListTodo, RefreshCw } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const failedJobs = [
  {
    title: "PPT 图片 · 百格光窗",
    reason: "画面文字检查未通过",
    capability: "教学图片",
    time: "11:42",
  },
  {
    title: "导入视频 · 镜头 3",
    reason: "视频首尾状态不连续",
    capability: "课堂视频",
    time: "10:18",
  },
  { title: "课堂旁白 · 场次 2", reason: "语音服务响应超时", capability: "语音合成", time: "09:56" },
];

export function AdminUsagePage() {
  return (
    <div className="p-5 md:p-8">
      <FocusPageHeader
        description="聚焦任务积压、失败、异常服务和费用异常，提供可直接处理的动作。"
        title="运行与费用"
      />
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          [ListTodo, "当前积压", "12", "3 项等待超过 10 分钟"],
          [AlertTriangle, "近 24 小时失败率", "3.8%", "视频服务高于平时"],
          [CircleDollarSign, "今日费用", "¥286.40", "预算使用 72%"],
          [Clock3, "最长等待", "18 分钟", "课堂视频队列"],
        ].map(([Icon, title, value, detail]) => {
          const Comp = Icon as typeof ListTodo;
          return (
            <article
              className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5"
              key={String(title)}
            >
              <Comp aria-hidden="true" className="size-5 text-[var(--sh-brand-600)]" />
              <p className="mt-4 text-sm text-[var(--sh-ink-muted)]">{String(title)}</p>
              <p className="mt-1 text-2xl font-bold text-[var(--sh-ink-strong)]">{String(value)}</p>
              <p className="mt-2 text-xs text-[var(--sh-ink-faint)]">{String(detail)}</p>
            </article>
          );
        })}
      </div>
      <section className="mt-6 rounded-[var(--sh-radius-md)] border border-[var(--sh-warning)]/30 bg-[var(--sh-warning-soft)] p-5">
        <div className="flex flex-wrap items-start gap-4">
          <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 text-[var(--sh-warning)]" />
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-[var(--sh-ink-strong)]">课堂视频服务响应变慢</h2>
            <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">
              最近 30 分钟平均等待 14 分钟，系统已将新任务限制为 2 个并发。已有任务不会取消。
            </p>
          </div>
          <Button size="sm" variant="secondary">
            查看服务规则
          </Button>
        </div>
      </section>
      <section className="mt-7">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[var(--sh-ink-strong)]">需要处理的失败任务</h2>
          <Button size="sm" variant="quiet">
            <RefreshCw aria-hidden="true" />
            刷新
          </Button>
        </div>
        <div className="divide-y divide-[var(--sh-line-subtle)] rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white px-5">
          {failedJobs.map((job) => (
            <div className="flex flex-wrap items-center gap-4 py-5" key={job.title}>
              <StatusBadge status="failed" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">{job.title}</p>
                <p className="mt-1 text-xs text-[var(--sh-ink-muted)]">
                  {job.reason} · {job.capability}
                </p>
              </div>
              <span className="text-xs text-[var(--sh-ink-faint)]">{job.time}</span>
              <Button size="sm" variant="secondary">
                查看并重试
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
