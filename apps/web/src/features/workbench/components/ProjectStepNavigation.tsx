import { NavLink } from "react-router-dom";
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
  return (
    <nav aria-label="课时制作流程" className="px-2 pb-6">
      {projectSteps.map((group) => (
        <div className="mb-5" key={group.group}>
          {!collapsed ? (
            <p className="mb-1 px-3 text-xs font-semibold text-[var(--sh-ink-faint)]">
              {group.group}
            </p>
          ) : null}
          {group.items.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  "mb-0.5 flex min-h-10 items-center gap-2 rounded-[var(--sh-radius-sm)] px-3 text-sm text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)] hover:text-[var(--sh-ink-strong)]",
                  isActive && "bg-[var(--sh-brand-50)] font-semibold text-[var(--sh-brand-700)]",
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
                  item.status === "approved"
                    ? "bg-[var(--sh-success)]"
                    : item.status === "review_required"
                      ? "bg-[var(--sh-warning)]"
                      : item.status === "ready"
                        ? "bg-[var(--sh-brand-500)]"
                        : "bg-[var(--sh-line-strong)]",
                )}
              />
              {!collapsed ? <span className="min-w-0 flex-1 truncate">{item.label}</span> : null}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}
