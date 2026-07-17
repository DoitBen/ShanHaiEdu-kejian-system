import type { WorkflowStatus } from "@/entities/workflow/model";
import { cn } from "@/shared/lib/cn";

const statusMeta: Record<WorkflowStatus, { label: string; className: string }> = {
  disabled: { label: "未启用", className: "bg-slate-100 text-slate-600" },
  not_ready: { label: "等待前置内容", className: "bg-slate-100 text-slate-600" },
  ready: { label: "可以开始", className: "bg-blue-50 text-blue-700" },
  draft: { label: "草稿", className: "bg-slate-100 text-slate-700" },
  queued: { label: "等待处理", className: "bg-blue-50 text-blue-700" },
  running: { label: "制作中", className: "bg-blue-50 text-blue-700" },
  review_required: { label: "等待你确认", className: "bg-amber-50 text-amber-700" },
  approved: { label: "已完成", className: "bg-emerald-50 text-emerald-700" },
  partially_completed: { label: "部分完成", className: "bg-amber-50 text-amber-700" },
  failed: { label: "需要处理", className: "bg-red-50 text-red-700" },
  paused: { label: "已暂停", className: "bg-amber-50 text-amber-700" },
  cancel_requested: { label: "正在取消", className: "bg-slate-100 text-slate-700" },
  cancelled: { label: "已取消", className: "bg-slate-100 text-slate-600" },
  stale: { label: "内容已变化，建议更新", className: "bg-amber-50 text-amber-700" },
  skipped: { label: "本次已跳过", className: "bg-slate-100 text-slate-600" },
  unknown: { label: "状态待升级", className: "bg-red-50 text-red-700" },
};

export function StatusBadge({ status }: { status: WorkflowStatus }) {
  const meta = statusMeta[status];
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}
