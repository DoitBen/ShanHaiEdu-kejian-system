import * as Tabs from "@radix-ui/react-tabs";
import { CheckCircle2, CloudOff, PauseCircle, RefreshCw, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { LessonSummary } from "@/entities/project/model";
import { saveMockDraft, updateMockTask, useMockRuntime } from "@/shared/api/mocks/runtime";
import { apiConfig } from "@/shared/api/config";
import { demoLessonId, demoProjectId } from "@/shared/data/mockData";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

function taskTime(updatedAt: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(updatedAt));
}

export function TasksPage({ projectOnly = false }: { projectOnly?: boolean }) {
  const { projectId: routeProjectId } = useParams();
  const runtime = useMockRuntime();
  const [filter, setFilter] = useState("all");
  const connectionKey = projectOnly
    ? `project:${routeProjectId ?? ""}:events-connected`
    : "tasks:events-connected";
  const connectionValue = runtime.drafts[connectionKey]?.value;
  const connected =
    connectionValue === true ||
    (typeof connectionValue === "object" &&
      connectionValue !== null &&
      "status" in connectionValue &&
      connectionValue.status === "connected");
  const isMockMode = apiConfig.mode === "mock";
  const projectTasks = projectOnly
    ? runtime.tasks.filter((task) => task.project_id === routeProjectId)
    : runtime.tasks;
  const tasks = projectTasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "running") return task.status === "running" || task.status === "paused";
    return task.status !== "running" && task.status !== "paused";
  });

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-8 md:px-10">
      <FocusPageHeader
        description={
          projectOnly
            ? "查看本项目正在运行、等待确认和需要处理的任务。"
            : isMockMode
              ? "当前展示可刷新恢复的本地演示任务；真实后台任务等待服务端联调。"
              : "离开制作页面不会中断任务；这里会从服务端恢复最新状态。"
        }
        title={projectOnly ? "项目任务" : "任务中心"}
      />
      {isMockMode && !connected ? (
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[var(--sh-radius-sm)] border border-[var(--sh-warning)]/30 bg-[var(--sh-warning-soft)] p-4">
          <CloudOff aria-hidden="true" className="size-5 text-[var(--sh-warning)]" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">
              演示任务列表尚未重新载入
            </p>
            <p className="mt-1 text-xs text-[var(--sh-ink-muted)]">
              点击后会从本地演示数据重新读取任务；这不代表已建立真实实时连接。
            </p>
          </div>
          <Button
            onClick={() =>
              saveMockDraft(
                connectionKey,
                { checkedAt: new Date().toISOString(), status: "connected" },
                {
                  projectId: projectOnly ? routeProjectId : undefined,
                },
              )
            }
            size="sm"
            variant="secondary"
          >
            <RefreshCw aria-hidden="true" />
            重新连接
          </Button>
        </div>
      ) : isMockMode ? (
        <div className="mt-6 flex items-center gap-2 rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)] p-3 text-sm font-semibold text-[var(--sh-success)]">
          <CheckCircle2 aria-hidden="true" className="size-4" />
          本地演示任务已重新载入
        </div>
      ) : (
        <div className="mt-6 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-3 text-sm text-[var(--sh-ink-muted)]">
          实时任务连接由服务端会话建立；断线恢复以服务端任务快照为准。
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
        {tasks.map((task) => {
          const taskProjectId = task.project_id ?? demoProjectId;
          const lessonDraft = runtime.drafts[`project:${taskProjectId}:lessons`]?.value;
          const taskLessonId = Array.isArray(lessonDraft)
            ? ((lessonDraft as LessonSummary[])[0]?.id ?? demoLessonId)
            : demoLessonId;
          return (
            <article
              className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5"
              key={task.id}
            >
              <div className="flex flex-wrap items-start gap-4">
                <StatusBadge status={task.status} />
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-[var(--sh-ink-strong)]">{task.title}</h2>
                  <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">{task.detail}</p>
                  {task.status === "running" || task.status === "paused" ? (
                    <div className="mt-4 flex items-center gap-3">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--sh-line-subtle)]">
                        <span
                          className="block h-full rounded-full bg-[var(--sh-brand-500)]"
                          style={{ width: `${String(task.progress)}%` }}
                        />
                      </span>
                      <span className="text-xs text-[var(--sh-ink-muted)]">
                        当前阶段：{task.status === "paused" ? "已暂停，可随时继续" : task.stage}
                      </span>
                    </div>
                  ) : null}
                </div>
                <span className="text-xs text-[var(--sh-ink-faint)]">
                  {taskTime(task.updated_at)}
                </span>
                <div className="flex gap-2">
                  {task.status === "partially_completed" ? (
                    <Button
                      onClick={() =>
                        updateMockTask(task.id, {
                          detail: "失败图片已重新加入队列，其余已完成内容保持不变",
                          progress: 0,
                          retry_count: task.retry_count + 1,
                          stage: "等待局部重试",
                          status: "queued",
                        })
                      }
                      size="sm"
                      variant="secondary"
                    >
                      <RotateCcw aria-hidden="true" />
                      只重试失败项
                    </Button>
                  ) : task.status === "running" || task.status === "paused" ? (
                    <Button
                      onClick={() =>
                        updateMockTask(task.id, {
                          status: task.status === "paused" ? "running" : "paused",
                        })
                      }
                      size="sm"
                      variant="quiet"
                    >
                      <PauseCircle aria-hidden="true" />
                      {task.status === "paused" ? "继续" : "暂停"}
                    </Button>
                  ) : (
                    <Button asChild size="sm">
                      <Link
                        to={`/app/projects/${taskProjectId}/lessons/${taskLessonId}/work/lesson-plan`}
                      >
                        去确认
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
        {tasks.length === 0 ? (
          <p className="rounded-[var(--sh-radius-sm)] bg-white p-6 text-sm text-[var(--sh-ink-muted)]">
            当前筛选下没有任务。
          </p>
        ) : null}
      </div>
    </div>
  );
}
