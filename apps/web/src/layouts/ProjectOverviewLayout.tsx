import { ChevronRight, FolderOpen } from "lucide-react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import { useMockRuntime } from "@/shared/api/mocks/runtime";
import { cn } from "@/shared/lib/cn";

const tabs = [
  { label: "项目总览", path: "" },
  { label: "教材与课时", path: "materials" },
  { label: "课时工作台", path: "lessons" },
  { label: "素材与成果", path: "results" },
  { label: "项目任务", path: "tasks" },
  { label: "项目交付", path: "delivery" },
];

export function ProjectOverviewLayout() {
  const { projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const project = runtime.projects.find((item) => item.id === projectId);
  const base = `/app/projects/${projectId}`;

  return (
    <div className="min-h-[calc(100vh-var(--sh-topbar-height))] bg-[var(--sh-surface-warm)]">
      <div className="border-b border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)]">
        <div className="mx-auto max-w-[1600px] px-4 pt-5 md:px-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-[var(--sh-ink-muted)]">
            <FolderOpen aria-hidden="true" className="size-4" />
            <NavLink className="hover:text-[var(--sh-ink-strong)]" to="/app/projects">
              项目
            </NavLink>
            <ChevronRight aria-hidden="true" className="size-4" />
            <span className="text-[var(--sh-ink-strong)]">{project?.title ?? "项目"}</span>
          </div>
          <nav aria-label="项目导航" className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const to = tab.path ? `${base}/${tab.path}` : base;
              return (
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      "shrink-0 border-b-2 border-transparent px-4 py-3 text-sm font-medium text-[var(--sh-ink-muted)]",
                      isActive && "border-[var(--sh-brand-500)] text-[var(--sh-ink-strong)]",
                    )
                  }
                  end={!tab.path}
                  key={tab.path}
                  to={to}
                >
                  {tab.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
