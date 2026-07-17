import { AlertTriangle, CirclePause, CloudCog, MessageSquareText } from "lucide-react";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { Button } from "@/shared/ui/Button";

export function ScenarioStateNotice({ scenario }: { scenario: string | null }) {
  const { openContextDrawer } = useWorkbenchUi();
  if (scenario === "node_running") {
    return (
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-4 py-3 text-sm">
        <CloudCog aria-hidden="true" className="size-5 text-[var(--sh-brand-600)]" />
        <span className="flex-1 text-[var(--sh-ink-default)]">
          系统正在准备当前作品。可以离开页面，返回后会从最新阶段继续显示。
        </span>
        <Button size="sm" variant="quiet">
          查看后台任务
        </Button>
      </div>
    );
  }
  if (scenario === "node_partial") {
    return (
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--sh-warning)]/20 bg-[var(--sh-warning-soft)] px-4 py-3 text-sm">
        <AlertTriangle aria-hidden="true" className="size-5 text-[var(--sh-warning)]" />
        <span className="flex-1 text-[var(--sh-ink-default)]">
          8 项已完成，1 项需要处理。已完成内容保持不变，可以只重试失败项。
        </span>
        <Button size="sm" variant="secondary">
          只重试失败项
        </Button>
      </div>
    );
  }
  if (scenario === "node_stale") {
    return (
      <div className="border-b border-[var(--sh-warning)]/20 bg-[var(--sh-warning-soft)] px-4 py-3 text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <AlertTriangle aria-hidden="true" className="size-5 text-[var(--sh-warning)]" />
          <span className="flex-1 text-[var(--sh-ink-default)]">
            上游内容已批准新版本，当前作品可能需要更新。旧版本不会被自动删除。
          </span>
          <Button size="sm">根据新内容更新</Button>
          <Button size="sm" variant="secondary">
            继续使用当前版本
          </Button>
          <Button size="sm" variant="quiet">
            查看影响范围
          </Button>
        </div>
      </div>
    );
  }
  if (scenario === "prompt_review") {
    return (
      <div className="flex flex-wrap items-center gap-3 border-b border-[var(--sh-line-subtle)] bg-white px-4 py-3 text-sm">
        <MessageSquareText aria-hidden="true" className="size-5 text-[var(--sh-brand-600)]" />
        <span className="flex-1 text-[var(--sh-ink-default)]">
          生成前可以检查并修改业务要求，平台锁定约束保持只读。
        </span>
        <Button onClick={() => openContextDrawer("prompt")} size="sm" variant="secondary">
          查看完整生成指令
        </Button>
      </div>
    );
  }
  if (scenario === "cancelled") {
    return (
      <div className="flex items-center gap-3 border-b border-[var(--sh-line-subtle)] bg-[var(--sh-surface-soft)] px-4 py-3 text-sm">
        <CirclePause aria-hidden="true" className="size-5 text-[var(--sh-ink-muted)]" />
        <span className="text-[var(--sh-ink-default)]">
          本次制作已取消，已保存的草稿仍然保留。你可以修改要求后重新开始。
        </span>
      </div>
    );
  }
  return null;
}
