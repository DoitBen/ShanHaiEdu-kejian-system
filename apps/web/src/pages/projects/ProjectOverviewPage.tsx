import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  FileCheck2,
  PauseCircle,
  Presentation,
  Video,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { demoLessonId, demoProjectId, lessons, taskItems } from "@/shared/data/mockData";
import { Button, buttonVariants } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import { EmptyState } from "@/shared/ui/EmptyState";

const branches = [
  {
    title: "教案",
    detail: "十二部分动态结构",
    status: "review_required" as const,
    icon: FileCheck2,
    to: "lesson-plan",
  },
  {
    title: "PPT",
    detail: "等待批准教案",
    status: "not_ready" as const,
    icon: Presentation,
    to: "ppt-outline",
  },
  {
    title: "课堂导入视频",
    detail: "已选择导入方案，可以开始",
    status: "ready" as const,
    icon: Video,
    to: "master-script",
  },
];

export function ProjectOverviewPage() {
  const [searchParams] = useSearchParams();
  if (searchParams.get("scenario") === "project_empty") {
    return (
      <div className="mx-auto max-w-5xl px-5 py-10 md:px-10">
        <FocusPageHeader
          description="一个项目对应一个小知识点教材。上传后会先检查范围，再安排课时。"
          title="新的课件项目"
        />
        <div className="mt-7 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white">
          <EmptyState
            action={
              <Link className={buttonVariants({ size: "lg" })} to="/app/projects/new">
                上传教材
                <ArrowRight aria-hidden="true" />
              </Link>
            }
            description="项目还没有教材，因此暂时不能安排课时或制作教案。"
            icon={BookOpen}
            title="先上传当前知识点的教材"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-[1440px] space-y-8 px-5 py-8 md:px-10 lg:px-16">
      <FocusPageHeader
        action={
          <Button variant="secondary">
            <PauseCircle aria-hidden="true" />
            暂停自动制作
          </Button>
        }
        description="六年级 · 人教版 · 百分数的意义与读写"
        status={<StatusBadge status="review_required" />}
        title="认识百分数"
      />

      <section className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-[var(--sh-radius-md)] bg-white p-6 shadow-[var(--sh-shadow-card)] md:p-8">
          <p className="text-sm font-semibold text-[var(--sh-brand-600)]">现在继续</p>
          <h2 className="mt-2 text-2xl font-bold text-[var(--sh-ink-strong)]">确认第 1 课时教案</h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--sh-ink-muted)]">
            系统已完成结构、知识范围和提前讲授检查。请重点查看课堂探究环节，再决定是否通过。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className={buttonVariants({ size: "lg" })}
              to={`/app/projects/${demoProjectId}/lessons/${demoLessonId}/work/lesson-plan`}
            >
              打开教案
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              className={buttonVariants({ size: "lg", variant: "secondary" })}
              to={`/app/projects/${demoProjectId}/lessons/${demoLessonId}/work/intro-options`}
            >
              查看课堂导入方案
            </Link>
          </div>
        </article>

        <aside className="rounded-[var(--sh-radius-md)] border border-[var(--sh-warning)]/30 bg-[var(--sh-warning-soft)] p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-[var(--sh-warning)]"
            />
            <div>
              <h2 className="font-semibold text-[var(--sh-ink-strong)]">
                全自动制作已在费用门槛暂停
              </h2>
              <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
                继续制作 9 张 PPT 图片预计需要 4.20 元。确认后仅恢复这一批任务。
              </p>
              <Button className="mt-4" size="sm">
                确认并继续
              </Button>
            </div>
          </div>
        </aside>
      </section>

      <section aria-labelledby="lessons-title">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[var(--sh-ink-strong)]" id="lessons-title">
            课时
          </h2>
          <Link
            className="text-sm font-semibold text-[var(--sh-brand-600)]"
            to={`/app/projects/${demoProjectId}/lessons`}
          >
            查看课时工作台
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {lessons.map((lesson) => (
            <article
              className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5"
              key={lesson.id}
            >
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
                  <BookOpen aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-[var(--sh-ink-strong)]">{lesson.title}</h3>
                  <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">{lesson.scope}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <StatusBadge status={lesson.planStatus} />
                    <span className="text-xs text-[var(--sh-ink-muted)]">
                      {lesson.duration} 分钟
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="branches-title">
        <h2 className="text-xl font-bold text-[var(--sh-ink-strong)]" id="branches-title">
          当前成果
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {branches.map(({ detail, icon: Icon, status, title, to }) => (
            <Link
              className="group rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5 hover:border-[var(--sh-brand-300)]"
              key={title}
              to={`/app/projects/${demoProjectId}/lessons/${demoLessonId}/work/${to}`}
            >
              <div className="flex items-center justify-between gap-3">
                <Icon aria-hidden="true" className="size-5 text-[var(--sh-brand-600)]" />
                <StatusBadge status={status} />
              </div>
              <h3 className="mt-5 font-semibold text-[var(--sh-ink-strong)]">{title}</h3>
              <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">{detail}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--sh-brand-600)]">
                打开
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="tasks-title">
        <h2 className="text-xl font-bold text-[var(--sh-ink-strong)]" id="tasks-title">
          项目任务
        </h2>
        <div className="mt-4 divide-y divide-[var(--sh-line-subtle)] rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white px-5">
          {taskItems.slice(0, 2).map((task) => (
            <div className="flex flex-wrap items-center gap-4 py-4" key={task.id}>
              <StatusBadge status={task.status} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">{task.title}</p>
                <p className="text-xs text-[var(--sh-ink-muted)]">{task.detail}</p>
              </div>
              <span className="text-xs text-[var(--sh-ink-faint)]">{task.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
