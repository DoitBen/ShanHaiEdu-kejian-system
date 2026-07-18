import {
  ArrowRight,
  BookOpen,
  Image,
  PlaySquare,
  Presentation,
  Sparkles,
  Upload,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { LessonSummary } from "@/entities/project/model";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
import { RecentCreationRail } from "@/features/creation-studio/RecentCreationRail";
import { CreatorRail } from "@/features/navigation/CreatorRail";
import { useProjectsQuery } from "@/features/projects/hooks/useProjectsQuery";
import { apiConfig } from "@/shared/api/config";
import { useMockRuntime } from "@/shared/api/mocks/runtime";
import { useMockSession } from "@/shared/auth/mockAuth";
import { demoLessonId } from "@/shared/data/mockData";
import { cn } from "@/shared/lib/cn";
import { Button, buttonVariants } from "@/shared/ui/Button";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const creativeEntries = [
  {
    detail: "画课堂情境、教具和数学关系",
    icon: Image,
    title: "画一张教学图片",
    to: "/app/creation/images",
    type: "image" as const,
    variant: 0,
  },
  {
    detail: "把一个课堂问题变成导入片段",
    icon: PlaySquare,
    title: "做一段课堂视频",
    to: "/app/creation/videos",
    type: "video" as const,
    variant: 1,
  },
  {
    detail: "从封面到课堂练习完整制作",
    icon: Presentation,
    title: "制作一套教学 PPT",
    to: "/app/creation/presentations",
    type: "presentation" as const,
    variant: 0,
  },
];

export function HomePage() {
  const session = useMockSession();
  const runtime = useMockRuntime();
  const projectQuery = useProjectsQuery();
  const currentProject = projectQuery.data?.[0];
  const currentLessonDraft = currentProject
    ? runtime.drafts[`project:${currentProject.id}:lessons`]?.value
    : undefined;
  const currentLessonId = Array.isArray(currentLessonDraft)
    ? ((currentLessonDraft as LessonSummary[])[0]?.id ?? demoLessonId)
    : demoLessonId;
  const continueTo = currentProject
    ? apiConfig.mode === "mock"
      ? `/app/projects/${currentProject.id}/lessons/${currentLessonId}/work/lesson-plan`
      : `/app/projects/${currentProject.id}`
    : "/app/projects";
  const projectStateLabel = currentProject?.archived
    ? "已归档"
    : currentProject?.status === "draft"
      ? "准备课程"
      : "制作中";

  return (
    <div className="min-h-[calc(100vh-var(--sh-topbar-height))] bg-[var(--sh-surface-canvas)] px-4 py-5 md:px-5">
      <div
        className={cn(
          "mx-auto grid max-w-[1540px] gap-5",
          apiConfig.mode === "mock"
            ? "lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[240px_minmax(0,1fr)_300px]"
            : "xl:grid-cols-[240px_minmax(0,1fr)]",
        )}
      >
        <CreatorRail className="sticky top-[calc(var(--sh-topbar-height)+20px)] hidden h-[calc(100vh-var(--sh-topbar-height)-40px)] xl:block" />

        <div className="min-w-0">
          <header className="flex flex-col gap-4 rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] px-5 py-5 shadow-[var(--sh-shadow-card)] sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--sh-brand-600)]">
                {session?.user.role === "admin" ? "管理员" : "老师"}，欢迎回到你的创作桌
              </p>
              <h1 className="mt-1 text-[28px] font-semibold leading-tight">今天想创作什么？</h1>
              <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
                把一份教材，变成孩子看得懂、老师讲得顺的课堂作品。
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button asChild>
                <Link to="/app/projects/new">
                  <Upload aria-hidden="true" />
                  上传教材
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to={currentProject ? `/app/projects/${currentProject.id}` : "/app/projects"}>
                  继续创作
                </Link>
              </Button>
            </div>
          </header>

          <section aria-labelledby="creative-title" className="mt-5">
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-full bg-[var(--sh-brand-100)] text-[var(--sh-brand-700)]">
                  <Sparkles aria-hidden="true" className="size-4" />
                </span>
                <h2 className="text-lg font-semibold" id="creative-title">
                  选择一件作品，马上开始
                </h2>
              </div>
              <Link className="text-sm font-medium text-[var(--sh-brand-700)]" to="/app/creation">
                进入创作中心
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {creativeEntries.map(({ detail, icon: Icon, title, to, type, variant }) => (
                <Link
                  className="group overflow-hidden rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] shadow-[var(--sh-shadow-card)] transition-[transform,box-shadow] duration-[var(--sh-duration-normal)] hover:-translate-y-0.5 hover:shadow-[var(--sh-shadow-hover)]"
                  key={to}
                  to={to}
                >
                  <div className="overflow-hidden bg-[var(--sh-surface-soft)] p-2">
                    <CreativeResultVisual
                      ratio={type === "image" ? "4:3" : undefined}
                      type={type}
                      variant={variant}
                    />
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-700)]">
                      <Icon aria-hidden="true" className="size-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <strong className="block truncate text-sm text-[var(--sh-ink-strong)]">
                        {title}
                      </strong>
                      <span className="mt-0.5 block truncate text-xs text-[var(--sh-ink-muted)]">
                        {detail}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="ml-auto size-4 shrink-0 text-[var(--sh-brand-600)] transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="continue-title" className="mt-5">
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-lg font-semibold" id="continue-title">
                继续完成这节课
              </h2>
              <Link className="text-sm font-medium text-[var(--sh-brand-700)]" to="/app/projects">
                全部项目
              </Link>
            </div>
            {projectQuery.isLoading ? (
              <div
                className="h-36 animate-pulse rounded-[var(--sh-radius-lg)] bg-[var(--sh-surface-soft)] motion-reduce:animate-none"
                role="status"
              >
                <span className="sr-only">正在读取最近项目</span>
              </div>
            ) : currentProject ? (
              <article className="grid overflow-hidden rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] shadow-[var(--sh-shadow-card)] sm:grid-cols-[210px_minmax(0,1fr)]">
                <div className="grid min-h-32 place-items-center bg-[var(--sh-brand-50)] p-3">
                  {apiConfig.mode === "mock" ? (
                    <CreativeResultVisual type="presentation" variant={1} />
                  ) : (
                    <span className="grid size-14 place-items-center rounded-full bg-[var(--sh-surface-elevated)] text-[var(--sh-brand-700)] shadow-[var(--sh-shadow-card)]">
                      <BookOpen aria-hidden="true" className="size-6" />
                    </span>
                  )}
                </div>
                <div className="flex min-w-0 flex-col justify-center p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-[var(--sh-ink-muted)]">
                        {currentProject.grade} · {currentProject.textbookEdition}
                      </span>
                      <span className="rounded-full bg-[var(--sh-brand-50)] px-2.5 py-1 text-xs font-semibold text-[var(--sh-brand-700)]">
                        {projectStateLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 truncate text-xl font-semibold">{currentProject.title}</h3>
                    <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">
                      下一步：{currentProject.nextAction}
                    </p>
                  </div>
                  <Link
                    className={buttonVariants({ className: "mt-4 shrink-0 sm:mt-0" })}
                    to={continueTo}
                  >
                    继续制作
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ) : (
              <div className="rounded-[var(--sh-radius-lg)] bg-[var(--sh-surface-elevated)] p-6 text-center shadow-[var(--sh-shadow-card)]">
                <p className="text-sm text-[var(--sh-ink-muted)]">还没有项目，从一份教材开始。</p>
              </div>
            )}
          </section>

          {apiConfig.mode === "mock" ? (
            <section aria-labelledby="pending-title" className="mt-5">
              <h2 className="sr-only" id="pending-title">
                等待处理
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {runtime.tasks.slice(0, 2).map((task) => (
                  <Link
                    className="flex min-w-0 items-center gap-3 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)]/82 px-4 py-3 shadow-[var(--sh-shadow-card)] hover:bg-[var(--sh-surface-elevated)]"
                    key={task.id}
                    to="/app/tasks"
                  >
                    <StatusBadge status={task.status} />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">
                      {task.title}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[var(--sh-brand-600)]"
                    />
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        {apiConfig.mode === "mock" ? (
          <RecentCreationRail className="h-fit lg:sticky lg:top-[calc(var(--sh-topbar-height)+20px)]" />
        ) : null}
      </div>
    </div>
  );
}
