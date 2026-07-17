import * as Tabs from "@radix-ui/react-tabs";
import { CheckCircle2, CloudOff, PauseCircle, RefreshCw, RotateCcw } from "lucide-react";
import { useState } from "react";
import { taskItems } from "@/shared/data/mockData";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

export function TasksPage({ projectOnly = false }: { projectOnly?: boolean }) {
  const [connected, setConnected] = useState(false);
  const [filter, setFilter] = useState("all");
  const [retried, setRetried] = useState(false);
  const tasks = taskItems.filter(
    (task) =>
      filter === "all" ||
      (filter === "running" ? task.status === "running" : task.status !== "running"),
  );
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-8 md:px-10">
      <FocusPageHeader
        description={
          projectOnly
            ? "查看本项目正在运行、等待确认和需要处理的任务。"
            : "离开制作页面不会中断任务；这里会从服务端恢复最新状态。"
        }
        title={projectOnly ? "项目任务" : "任务中心"}
      />
      {!connected ? (
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[var(--sh-radius-sm)] border border-[var(--sh-warning)]/30 bg-[var(--sh-warning-soft)] p-4">
          <CloudOff aria-hidden="true" className="size-5 text-[var(--sh-warning)]" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">实时更新刚刚中断</p>
            <p className="mt-1 text-xs text-[var(--sh-ink-muted)]">
              任务仍在后台继续。已使用上次事件位置重新连接，并与最新任务快照核对。
            </p>
          </div>
          <Button onClick={() => setConnected(true)} size="sm" variant="secondary">
            <RefreshCw aria-hidden="true" />
            重新连接
          </Button>
        </div>
      ) : (
        <div className="mt-6 flex items-center gap-2 rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)] p-3 text-sm font-semibold text-[var(--sh-success)]">
          <CheckCircle2 aria-hidden="true" className="size-4" />
          实时更新已恢复，任务状态已核对
        </div>
      )}
      <Tabs.Root className="mt-6" onValueChange={setFilter} value={filter}>
        <Tabs.List
          aria-label="任务筛选"
          className="inline-flex rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-1"
        >
          <Tabs.Trigger
            className="rounded-md px-4 py-2 text-sm data-[state=active]:bg-white data-[state=active]:font-semibold data-[state=active]:shadow-sm"
            value="all"
          >
            全部
          </Tabs.Trigger>
          <Tabs.Trigger
            className="rounded-md px-4 py-2 text-sm data-[state=active]:bg-white data-[state=active]:font-semibold data-[state=active]:shadow-sm"
            value="running"
          >
            进行中
          </Tabs.Trigger>
          <Tabs.Trigger
            className="rounded-md px-4 py-2 text-sm data-[state=active]:bg-white data-[state=active]:font-semibold data-[state=active]:shadow-sm"
            value="action"
          >
            等待处理
          </Tabs.Trigger>
        </Tabs.List>
      </Tabs.Root>
      <div className="mt-5 space-y-3">
        {tasks.map((task, index) => (
          <article
            className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5"
            key={task.id}
          >
            <div className="flex flex-wrap items-start gap-4">
              <StatusBadge status={task.status} />
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold text-[var(--sh-ink-strong)]">{task.title}</h2>
                <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">
                  {index === 1 && retried
                    ? "失败图片已重新加入队列，其余 8 张保持不变"
                    : task.detail}
                </p>
                {task.status === "running" ? (
                  <div className="mt-4 flex items-center gap-3">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--sh-line-subtle)]">
                      <span className="block h-full w-2/3 rounded-full bg-[var(--sh-brand-500)]" />
                    </span>
                    <span className="text-xs text-[var(--sh-ink-muted)]">
                      当前阶段：{task.stage}
                    </span>
                  </div>
                ) : null}
              </div>
              <span className="text-xs text-[var(--sh-ink-faint)]">{task.time}</span>
              <div className="flex gap-2">
                {task.status === "partially_completed" ? (
                  <Button onClick={() => setRetried(true)} size="sm" variant="secondary">
                    <RotateCcw aria-hidden="true" />
                    只重试失败项
                  </Button>
                ) : task.status === "running" ? (
                  <Button size="sm" variant="quiet">
                    <PauseCircle aria-hidden="true" />
                    暂停
                  </Button>
                ) : (
                  <Button size="sm">去确认</Button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
