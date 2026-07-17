import { ArrowRight, Image, PlaySquare, Presentation, Sparkles, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import type { LessonSummary } from "@/entities/project/model";
import { useProjectsQuery } from "@/features/projects/hooks/useProjectsQuery";
import { useMockRuntime } from "@/shared/api/mocks/runtime";
import { useMockSession } from "@/shared/auth/mockAuth";
import { demoLessonId } from "@/shared/data/mockData";
import { Button, buttonVariants } from "@/shared/ui/Button";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import { PercentSlidePreview } from "@/features/home/components/PercentSlidePreview";
import { VideoScenePreview } from "@/features/home/components/VideoScenePreview";

const creativeEntries = [
  {
    title: "画一张教学图片",
    detail: "情境图、教具、数学关系图",
    icon: Image,
    to: "/app/creation/images",
    className: "bg-[var(--sh-success-soft)] text-[var(--sh-success)]",
  },
  {
    title: "做一段课堂视频",
    detail: "参考画面到完整片段",
    icon: PlaySquare,
    to: "/app/creation/videos",
    className: "bg-[var(--sh-brand-50)] text-[var(--sh-brand-700)]",
  },
  {
    title: "制作一套教学 PPT",
    detail: "白底图像化课堂课件",
    icon: Presentation,
    to: "/app/creation/presentations",
    className: "bg-[var(--sh-warning-soft)] text-[var(--sh-warning)]",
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

  return (
    <div className="bg-[var(--sh-surface-canvas)]">
      <section className="overflow-hidden border-b border-[var(--sh-line-subtle)] bg-[image:var(--sh-hero-gradient)]">
        <div className="mx-auto grid min-h-[352px] max-w-[1440px] items-center gap-8 px-5 py-10 md:grid-cols-[0.95fr_1.05fr] md:px-10 lg:px-16">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold text-[var(--sh-brand-600)]">
              {session?.user.name ?? "老师"}，你好
            </p>
            <h1 className="text-[28px] font-semibold leading-[1.3] text-[var(--sh-ink-strong)]">
              把一份教材，变成完整的课堂作品
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[var(--sh-ink-muted)]">
              从课时、教案到 PPT 和课堂导入视频，围绕同一个知识点持续创作。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/app/projects/new">
                  <Upload aria-hidden="true" />
                  上传教材，创建项目
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to={currentProject ? `/app/projects/${currentProject.id}` : "/app/projects"}>
                  继续上次创作
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl pb-7 pt-3">
            <div className="ml-auto w-[74%] rotate-[1deg]">
              <PercentSlidePreview />
            </div>
            <div className="absolute bottom-0 left-[3%] w-[42%] -rotate-1">
              <VideoScenePreview />
            </div>
            <div className="absolute bottom-2 right-0 w-[30%] rounded-[var(--sh-radius-md)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-elevated)] p-4 shadow-[var(--sh-shadow-floating)]">
              <p className="text-[10px] font-semibold text-[var(--sh-brand-600)]">课堂首问</p>
              <p className="mt-2 text-sm font-semibold leading-5 text-[var(--sh-ink-strong)]">
                为什么同一杯果汁，会有不同的甜度表示？
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] space-y-12 px-5 py-10 md:px-10 lg:px-16">
        <section aria-labelledby="continue-title">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[var(--sh-ink-strong)]" id="continue-title">
                继续创作
              </h2>
              <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">从最需要你确认的地方继续</p>
            </div>
            <Link
              className="text-sm font-semibold text-[var(--sh-brand-600)] hover:text-[var(--sh-brand-700)]"
              to="/app/projects"
            >
              查看全部项目
            </Link>
          </div>
          {currentProject ? (
            <article className="grid overflow-hidden rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] shadow-[var(--sh-shadow-card)] md:grid-cols-[0.78fr_1.22fr]">
              <div className="bg-[var(--sh-brand-50)] p-6 md:p-8">
                <PercentSlidePreview compact />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-[var(--sh-ink-muted)]">
                    {currentProject.grade} · {currentProject.textbookEdition}
                  </span>
                  <StatusBadge status="review_required" />
                </div>
                <h3 className="mt-3 text-2xl font-bold text-[var(--sh-ink-strong)]">
                  {currentProject.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
                  {currentProject.currentLesson}
                </p>
                <div className="mt-6 border-l-2 border-[var(--sh-brand-300)] pl-4">
                  <p className="text-xs font-semibold text-[var(--sh-brand-600)]">下一件事</p>
                  <p className="mt-1 font-medium text-[var(--sh-ink-strong)]">
                    {currentProject.nextAction}
                  </p>
                </div>
                <div className="mt-7">
                  <Link
                    className={buttonVariants({ size: "lg" })}
                    to={`/app/projects/${currentProject.id}/lessons/${currentLessonId}/work/lesson-plan`}
                  >
                    继续制作
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ) : (
            <div className="rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] p-8 text-center shadow-[var(--sh-shadow-card)]">
              <p className="text-sm text-[var(--sh-ink-muted)]">还没有项目，从教材开始创建。</p>
              <Link className={buttonVariants({ className: "mt-4" })} to="/app/projects/new">
                创建项目
              </Link>
            </div>
          )}
        </section>

        <section aria-labelledby="creative-title">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
              <Sparkles aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-[var(--sh-ink-strong)]" id="creative-title">
                今天想制作什么
              </h2>
              <p className="text-sm text-[var(--sh-ink-muted)]">
                也可以不创建项目，直接开始一件作品
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {creativeEntries.map(({ className, detail, icon: Icon, title, to }) => (
              <Link
                className="group flex min-h-32 items-center gap-5 rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] p-5 shadow-[var(--sh-shadow-card)] transition-[border-color,transform,box-shadow] duration-[var(--sh-duration-normal)] hover:-translate-y-0.5 hover:border-[var(--sh-brand-300)] hover:shadow-[var(--sh-shadow-hover)]"
                key={to}
                to={to}
              >
                <span
                  className={`grid size-14 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] ${className}`}
                >
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span className="min-w-0">
                  <strong className="block text-lg text-[var(--sh-ink-strong)]">{title}</strong>
                  <span className="mt-1 block text-sm text-[var(--sh-ink-muted)]">{detail}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="ml-auto size-5 shrink-0 text-[var(--sh-ink-faint)] transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="pending-title" className="pb-6">
          <h2 className="text-xl font-semibold text-[var(--sh-ink-strong)]" id="pending-title">
            等待处理
          </h2>
          <div className="mt-5 divide-y divide-[var(--sh-line-default)] rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] px-5 shadow-[var(--sh-shadow-card)]">
            {runtime.tasks.map((task) => (
              <Link
                className="flex flex-wrap items-center gap-4 py-5 hover:text-[var(--sh-brand-600)]"
                key={task.id}
                to="/app/tasks"
              >
                <StatusBadge status={task.status} />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--sh-ink-strong)]">{task.title}</p>
                  <p className="mt-0.5 text-sm text-[var(--sh-ink-muted)]">{task.detail}</p>
                </div>
                <span className="text-xs text-[var(--sh-ink-faint)]">
                  {new Intl.DateTimeFormat("zh-CN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }).format(new Date(task.updated_at))}
                </span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
