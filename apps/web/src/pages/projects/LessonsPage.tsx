import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import type { LessonSummary } from "@/entities/project/model";
import { useMockRuntime } from "@/shared/api/mocks/runtime";
import { lessons } from "@/shared/data/mockData";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

export function LessonsPage() {
  const { projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const project = runtime.projects.find((item) => item.id === projectId);
  const savedLessons = runtime.drafts[`project:${projectId}:lessons`]?.value;
  const lessonItems: LessonSummary[] = Array.isArray(savedLessons)
    ? (savedLessons as LessonSummary[])
    : lessons.map((lesson, index) =>
        index === 0 && project
          ? {
              ...lesson,
              title: `第 1 课时 · ${project.knowledge_point}`,
              scope: `围绕${project.knowledge_point}完成概念理解、例题探究与课堂练习。`,
            }
          : { ...lesson },
      );
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-6 md:px-8">
      <FocusPageHeader
        description="每个课时独立拥有教案，以及可选的 PPT 和课堂导入视频。"
        title="课时工作台"
      />
      <div className="mt-7 space-y-4">
        {lessonItems.map((lesson, index) => (
          <article
            className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-5 md:p-6"
            key={lesson.id}
          >
            <div className="flex flex-wrap items-start gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
                <BookOpen aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[var(--sh-brand-600)]">课时 {index + 1}</p>
                <h2 className="mt-1 text-lg font-bold text-[var(--sh-ink-strong)]">
                  {lesson.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm text-[var(--sh-ink-muted)]">{lesson.scope}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-[var(--sh-ink-faint)]">
                  <Clock3 aria-hidden="true" className="size-3.5" />
                  {lesson.duration} 分钟
                </p>
              </div>
              <Link
                className="inline-flex min-h-10 items-center gap-2 rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-700)] px-4 text-sm font-semibold text-white shadow-[var(--sh-shadow-card)] hover:bg-[var(--sh-brand-900)]"
                to={`/app/projects/${projectId}/lessons/${lesson.id}/work/lesson-plan`}
              >
                进入课时
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-5 grid gap-3 border-t border-[var(--sh-line-subtle)] pt-5 sm:grid-cols-4">
              {(
                [
                  ["教案", lesson.planStatus],
                  ["课堂导入", lesson.introStatus],
                  ["PPT", lesson.pptStatus],
                  ["导入视频", lesson.videoStatus],
                ] as const
              ).map(([label, status]) => (
                <div
                  className="flex items-center justify-between gap-2 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] px-3 py-2.5"
                  key={label}
                >
                  <span className="text-sm font-medium text-[var(--sh-ink-default)]">{label}</span>
                  <StatusBadge status={status} />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
