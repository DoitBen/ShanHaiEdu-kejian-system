import {
  BellRing,
  FolderOpen,
  House,
  Image,
  Layers3,
  PlaySquare,
  Presentation,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/shared/lib/cn";

const items = [
  { end: true, icon: House, label: "今日工作台", to: "/app" },
  { icon: Layers3, label: "创作中心", to: "/app/creation" },
  { icon: FolderOpen, label: "我的项目", to: "/app/projects" },
  { icon: Image, label: "图片创作", to: "/app/creation/images" },
  { icon: PlaySquare, label: "视频创作", to: "/app/creation/videos" },
  { icon: Presentation, label: "PPT 创作", to: "/app/creation/presentations" },
  { icon: BellRing, label: "任务提醒", to: "/app/tasks" },
];

export function CreatorRail({ className }: { className?: string }) {
  return (
    <aside
      aria-label="创作导航"
      className={cn(
        "rounded-[var(--sh-radius-lg)] border border-white/70 bg-[var(--sh-surface-elevated)]/88 p-3 shadow-[var(--sh-shadow-floating)] backdrop-blur-sm",
        className,
      )}
    >
      <div className="px-3 pb-3 pt-2">
        <p className="text-xs font-medium tracking-[0.12em] text-[var(--sh-brand-600)]">
          我的创作桌
        </p>
        <p className="mt-1 text-lg font-semibold text-[var(--sh-ink-strong)]">今天从哪里开始？</p>
      </div>
      <nav aria-label="创作功能" className="space-y-1">
        {items.map(({ end, icon: Icon, label, to }) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                "group relative flex min-h-11 items-center gap-3 rounded-[var(--sh-radius-md)] px-3 text-sm font-medium text-[var(--sh-ink-default)] transition-[background-color,color,transform,box-shadow] duration-[var(--sh-duration-fast)] hover:translate-x-0.5 hover:bg-[var(--sh-surface-soft)]",
                isActive &&
                  "bg-[image:var(--sh-action-gradient)] text-white shadow-[0_5px_14px_rgb(128_82_46_/_22%)] hover:bg-[image:var(--sh-action-gradient-hover)]",
              )
            }
            end={end}
            key={to}
            to={to}
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-[10px] bg-[var(--sh-brand-50)] text-[var(--sh-brand-700)] transition-colors",
                    isActive && "bg-white/18 text-white",
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="mt-4 overflow-hidden rounded-[var(--sh-radius-md)] bg-[var(--sh-success-soft)] p-3">
        <p className="text-xs font-semibold text-[var(--sh-success-strong)]">今天的课堂灵感</p>
        <p className="mt-1 text-sm font-medium leading-5 text-[var(--sh-ink-strong)]">
          把生活里的数字，变成孩子看得懂的画面。
        </p>
      </div>
    </aside>
  );
}
