import { ImagePlus, Settings2, Sparkles } from "lucide-react";
import type { StudioConfig, StudioType } from "@/features/creation-studio/model";
import { Button } from "@/shared/ui/Button";

type CreationSetupPanelProps = {
  config: StudioConfig;
  description: string;
  descriptionLabel: string;
  type: StudioType;
  onAdvanced: () => void;
  onPrompt: () => void;
  onStart: () => void;
};

export function CreationSetupPanel({
  config,
  description,
  descriptionLabel,
  onAdvanced,
  onPrompt,
  onStart,
  type,
}: CreationSetupPanelProps) {
  const Icon = config.icon;
  return (
    <section className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5 shadow-[var(--sh-shadow-card)] md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[var(--sh-brand-600)]">准备作品</p>
          <h2 className="mt-1 text-2xl font-bold text-[var(--sh-ink-strong)]">
            {config.entryTitle}
          </h2>
        </div>
        <span className="grid size-12 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      </div>
      <label className="mt-7 block">
        <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">
          {descriptionLabel}
        </span>
        <textarea
          className="mt-2 min-h-36 w-full resize-y rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] p-4 leading-7 outline-none focus:border-[var(--sh-brand-500)]"
          defaultValue={description}
        />
      </label>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label>
          <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">画面风格</span>
          <select className="mt-1 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3 text-sm">
            <option>纸艺微缩</option>
            <option>清透实物插画</option>
            <option>柔和黏土</option>
          </select>
        </label>
        <label>
          <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">比例</span>
          <select className="mt-1 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3 text-sm">
            <option>16:9</option>
            <option>1:1</option>
            <option>4:3</option>
          </select>
        </label>
        <label>
          <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">数量</span>
          <select className="mt-1 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3 text-sm">
            <option>3 个候选</option>
            <option>2 个候选</option>
            <option>4 个候选</option>
          </select>
        </label>
        {type === "video" ? (
          <label>
            <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">持续时间</span>
            <select className="mt-1 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3 text-sm">
              <option>10 秒</option>
              <option>15 秒</option>
            </select>
          </label>
        ) : (
          <label className="flex min-h-16 cursor-pointer items-end">
            <span className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] text-sm font-semibold text-[var(--sh-brand-600)]">
              <ImagePlus aria-hidden="true" className="size-4" />
              添加参考图
            </span>
            <input className="sr-only" type="file" />
          </label>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Button onClick={onStart} size="lg">
          <Sparkles aria-hidden="true" />
          {config.primaryLabel}
        </Button>
        <Button onClick={onPrompt} variant="secondary">
          查看和修改完整生成指令
        </Button>
        <Button onClick={onAdvanced} variant="quiet">
          <Settings2 aria-hidden="true" />
          进一步调整
        </Button>
      </div>
    </section>
  );
}
