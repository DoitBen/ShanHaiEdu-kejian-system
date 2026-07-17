import * as Dialog from "@radix-ui/react-dialog";
import {
  ChevronLeft,
  ChevronRight,
  CirclePause,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, Outlet, useParams } from "react-router-dom";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "@/shared/ui/IconButton";
import { ContextDrawer } from "@/features/workbench/components/ContextDrawer";
import { ProjectStepNavigation } from "@/features/workbench/components/ProjectStepNavigation";
import { TaskStatusBar } from "@/features/workbench/components/TaskStatusBar";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { useProjectEvents } from "@/shared/api/useProjectEvents";

export function ProjectWorkbenchLayout() {
  const { lessonId = "", projectId = "" } = useParams();
  const { sidebarCollapsed, toggleSidebar } = useWorkbenchUi();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const base = `/app/projects/${projectId}/lessons/${lessonId}/work`;
  useProjectEvents(projectId);

  return (
    <div className="fixed inset-x-0 bottom-0 top-[var(--sh-topbar-height)] z-30 flex flex-col bg-[var(--sh-surface-canvas)]">
      <header className="flex min-h-14 items-center gap-3 border-b border-[var(--sh-line-subtle)] bg-white px-3 md:px-5">
        <Link
          aria-label="返回项目"
          className="inline-grid size-10 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)] hover:text-[var(--sh-ink-strong)]"
          to={`/app/projects/${projectId}`}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Link>
        <div className="hidden min-w-0 items-center gap-2 md:flex">
          <span className="truncate text-sm font-semibold text-[var(--sh-ink-strong)]">
            认识百分数
          </span>
          <ChevronRight aria-hidden="true" className="size-4 text-[var(--sh-ink-faint)]" />
          <span className="truncate text-sm text-[var(--sh-ink-muted)]">第 1 课时</span>
        </div>
        <button
          className="ml-auto hidden min-h-9 items-center gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] px-3 text-xs font-medium hover:bg-[var(--sh-surface-soft)] sm:flex"
          type="button"
        >
          半自动
          <ChevronRight aria-hidden="true" className="size-3.5 rotate-90" />
        </button>
        <span className="hidden text-xs text-[var(--sh-success)] lg:inline">已保存</span>
        <span className="hidden text-xs text-[var(--sh-ink-muted)] lg:inline">
          预计还需 4.20 元
        </span>
        <IconButton
          className="text-[var(--sh-warning)]"
          label={paused ? "继续制作" : "暂停制作"}
          onClick={() => setPaused((value) => !value)}
        >
          <CirclePause aria-hidden="true" />
        </IconButton>
        <IconButton className="md:hidden" label="打开课时流程" onClick={() => setMobileOpen(true)}>
          <Menu aria-hidden="true" />
        </IconButton>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside
          className={cn(
            "hidden shrink-0 overflow-y-auto border-r border-[var(--sh-line-subtle)] bg-white transition-[width] duration-[var(--sh-duration-normal)] md:block",
            sidebarCollapsed ? "w-16" : "w-[var(--sh-project-sidebar-width)]",
          )}
        >
          <div className="flex h-12 items-center justify-end px-3">
            <IconButton label={sidebarCollapsed ? "展开流程" : "收起流程"} onClick={toggleSidebar}>
              {sidebarCollapsed ? (
                <PanelLeftOpen aria-hidden="true" />
              ) : (
                <PanelLeftClose aria-hidden="true" />
              )}
            </IconButton>
          </div>
          <ProjectStepNavigation base={base} collapsed={sidebarCollapsed} />
        </aside>

        <section className="min-w-0 flex-1 overflow-y-auto">
          <Outlet />
        </section>
      </div>
      <TaskStatusBar />
      <ContextDrawer />
      <Dialog.Root onOpenChange={setMobileOpen} open={mobileOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--sh-surface-inverse)]/30" />
          <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-[min(86vw,320px)] overflow-y-auto bg-white p-3 shadow-[var(--sh-shadow-floating)] md:hidden">
            <div className="mb-3 flex min-h-12 items-center justify-between px-2">
              <Dialog.Title className="font-semibold text-[var(--sh-ink-strong)]">
                课时制作流程
              </Dialog.Title>
              <Dialog.Description className="sr-only">选择要打开的课时制作步骤</Dialog.Description>
              <Dialog.Close asChild>
                <IconButton label="关闭课时流程">
                  <X aria-hidden="true" />
                </IconButton>
              </Dialog.Close>
            </div>
            <ProjectStepNavigation base={base} onNavigate={() => setMobileOpen(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
