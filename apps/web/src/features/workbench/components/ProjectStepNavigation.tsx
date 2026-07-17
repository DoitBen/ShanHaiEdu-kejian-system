import { NavLink, useParams } from "react-router-dom";
import type { ContractWorkflowStatus } from "@/entities/workflow/model";
import { useMockRuntime } from "@/shared/api/mocks/runtime";
import { projectSteps } from "@/shared/data/mockData";
import { cn } from "@/shared/lib/cn";

type ProjectStepNavigationProps = {
  base: string;
  collapsed?: boolean;
  onNavigate?: () => void;
};

export function ProjectStepNavigation({
  base,
  collapsed = false,
  onNavigate,
}: ProjectStepNavigationProps) {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const statusFor = (stepKey: string): ContractWorkflowStatus => {
    if (stepKey === "materials") {
      return runtime.textbookFiles[projectId]?.some((file) => file.status === "ready")
        ? "ready"
        : "not_ready";
    }
    const nodeKey =
      stepKey === "lesson-plan-review"
        ? "lesson-plan"
        : stepKey === "intro-selection"
          ? "intro-options"
          : stepKey === "ppt-export"
            ? "ppt-pages"
            : stepKey;
    const expectedLessonId = nodeKey === "lesson-division" ? null : lessonId;
    return (
      Object.values(runtime.nodeStates).find(
        (node) =>
          node.project_id === projectId &&
          node.lesson_id === expectedLessonId &&
          node.node_key === nodeKey,
      )?.status ?? "not_ready"
    );
  };
  return (
    <nav aria-label="课时制作流程" className="px-2 pb-6">
      {projectSteps.map((group) => (
        <div className="mb-5" key={group.group}>
          {!collapsed ? (
            <p className="mb-1 px-3 text-xs font-semibold text-[var(--sh-ink-faint)]">
              {group.group}
            </p>
          ) : null}
          {group.items.map((item) => {
            const status = statusFor(item.key);
            return (
              <NavLink
                className={({ isActive }) =>
                  cn(
                    "relative mb-0.5 flex min-h-11 items-center gap-2 rounded-[var(--sh-radius-sm)] px-3 text-sm text-[var(--sh-ink-muted)] transition-colors duration-[var(--sh-duration-fast)] hover:bg-[var(--sh-surface-soft)] hover:text-[var(--sh-ink-strong)]",
                    isActive &&
                      "bg-[var(--sh-surface-soft)] font-semibold text-[var(--sh-brand-700)] before:absolute before:bottom-2 before:left-0 before:top-2 before:w-[3px] before:rounded-r-full before:bg-[var(--sh-brand-500)]",
                    collapsed && "justify-center px-2",
                  )
                }
                key={item.key}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                to={`${base}/${item.key}`}
              >
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    status === "approved"
                      ? "bg-[var(--sh-success)]"
                      : status === "review_required" || status === "stale"
                        ? "bg-[var(--sh-warning)]"
                        : status === "ready" || status === "queued" || status === "running"
                          ? "bg-[var(--sh-brand-500)]"
                          : "bg-[var(--sh-line-strong)]",
                  )}
                />
                {!collapsed ? <span className="min-w-0 flex-1 truncate">{item.label}</span> : null}
              </NavLink>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
