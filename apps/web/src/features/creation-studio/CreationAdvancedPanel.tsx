import { X } from "lucide-react";
import { IconButton } from "@/shared/ui/IconButton";

export function CreationAdvancedPanel({ onClose }: { onClose: () => void }) {
  return (
    <aside className="border-l border-[var(--sh-line-subtle)] bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-[var(--sh-ink-strong)]">进一步调整</h2>
        <IconButton label="关闭调整面板" onClick={onClose}>
          <X aria-hidden="true" />
        </IconButton>
      </div>
      <div className="mt-5 space-y-5">
        <label className="block">
          <span className="text-sm font-semibold">构图</span>
          <textarea
            className="mt-2 min-h-24 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] p-3 text-sm"
            defaultValue="主体位于画面中部，保留清晰前后层次；不出现复杂背景。"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">禁止项</span>
          <textarea
            className="mt-2 min-h-24 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] p-3 text-sm"
            defaultValue="文字、水印、Logo、准确数字、过度卡通化、恐怖元素。"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold">参考强度</span>
          <input
            aria-label="参考强度"
            className="mt-3 w-full accent-[var(--sh-brand-500)]"
            defaultValue="65"
            max="100"
            min="0"
            type="range"
          />
        </label>
      </div>
    </aside>
  );
}
