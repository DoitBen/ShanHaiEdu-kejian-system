import { CheckCircle2, CircleDollarSign, Cloud, LoaderCircle } from "lucide-react";

export function TaskStatusBar() {
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--sh-line-subtle)] bg-white px-4 py-2 text-xs text-[var(--sh-ink-muted)]">
      <span className="flex items-center gap-1.5 text-[var(--sh-success)]">
        <Cloud aria-hidden="true" className="size-3.5" />
        草稿已保存
      </span>
      <span className="flex items-center gap-1.5">
        <LoaderCircle
          aria-hidden="true"
          className="size-3.5 animate-spin text-[var(--sh-brand-500)] motion-reduce:animate-none"
        />
        另有 1 项任务在后台制作
      </span>
      <span className="flex items-center gap-1.5">
        <CircleDollarSign aria-hidden="true" className="size-3.5" />
        本项目已用 8.60 元
      </span>
      <span className="ml-auto hidden items-center gap-1.5 text-[var(--sh-success)] sm:flex">
        <CheckCircle2 aria-hidden="true" className="size-3.5" />
        连接正常
      </span>
    </div>
  );
}
