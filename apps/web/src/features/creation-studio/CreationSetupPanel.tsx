import { ImagePlus, Settings2, Sparkles } from "lucide-react";
import type { StudioConfig, StudioType } from "@/features/creation-studio/model";
import {
  appendTeacherSuggestion,
  teacherPromptSuggestions,
} from "@/features/creation-studio/teacherPromptSuggestions";
import { Button } from "@/shared/ui/Button";

type CreationSetupPanelProps = {
  config: StudioConfig;
  description: string;
  descriptionLabel: string;
  settings: CreationSettings;
  type: StudioType;
  onAdvanced: () => void;
  onDescriptionChange: (description: string) => void;
  onPrompt: () => void;
  onSettingsChange: (settings: Partial<CreationSettings>) => void;
  onStart: () => void;
};

export type CreationSettings = {
  candidateCount: string;
  duration: string;
  ratio: string;
  referenceName: string;
  style: string;
};

export function CreationSetupPanel({
  config,
  description,
  descriptionLabel,
  onAdvanced,
  onDescriptionChange,
  onPrompt,
  onSettingsChange,
  onStart,
  settings,
  type,
}: CreationSetupPanelProps) {
  const Icon = config.icon;
  return (
    <section className="rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] p-5 shadow-[var(--sh-shadow-card)] md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[var(--sh-brand-600)]">开始创作</p>
          <h2 className="mt-1 text-xl font-semibold text-[var(--sh-ink-strong)]">
            {config.entryTitle}
          </h2>
        </div>
        <span className="grid size-12 place-items-center rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-soft)] text-[var(--sh-brand-600)]">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      </div>
      <div className="mt-5 flex gap-3 rounded-[var(--sh-radius-md)] bg-[var(--sh-brand-50)] p-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--sh-surface-elevated)] text-[var(--sh-brand-600)] shadow-[var(--sh-shadow-card)]">
          <Sparkles aria-hidden="true" className="size-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">先从这一步开始</p>
          <p className="mt-0.5 text-sm leading-6 text-[var(--sh-ink-default)]">
            用一句话说清楚给谁看、做什么、课堂上怎么用。写好后点击下方的开始创作按钮。
          </p>
        </div>
      </div>
      <label className="mt-7 block">
        <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">
          {descriptionLabel}
        </span>
        <textarea
          className="mt-2 min-h-28 w-full resize-y rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] p-4 text-sm leading-6 outline-none transition-[border-color,box-shadow] duration-[var(--sh-duration-fast)] hover:border-[var(--sh-line-strong)] focus:border-[var(--sh-brand-500)] focus:shadow-[var(--sh-shadow-focus)]"
          onChange={(event) => onDescriptionChange(event.target.value)}
          value={description}
        />
      </label>
      <div className="mt-3">
        <p className="text-xs font-semibold text-[var(--sh-ink-muted)]">
          还想更具体？加一条课堂要求
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {teacherPromptSuggestions[type].map((suggestion) => (
            <button
              className="min-h-9 rounded-full border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-3 text-sm font-medium text-[var(--sh-brand-700)] transition-[background-color,border-color,transform] duration-[var(--sh-duration-fast)] hover:-translate-y-px hover:border-[var(--sh-brand-300)] hover:bg-[var(--sh-surface-elevated)]"
              key={suggestion.label}
              onClick={() => onDescriptionChange(appendTeacherSuggestion(description, suggestion))}
              type="button"
            >
              + {suggestion.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label>
          <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">画面风格</span>
          <select
            className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-3 text-sm"
            onChange={(event) => onSettingsChange({ style: event.target.value })}
            value={settings.style}
          >
            <option value="paper">纸艺微缩</option>
            <option value="illustration">清透实物插画</option>
            <option value="clay">柔和黏土</option>
          </select>
        </label>
        <label>
          <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">比例</span>
          <select
            className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-3 text-sm"
            onChange={(event) => onSettingsChange({ ratio: event.target.value })}
            value={settings.ratio}
          >
            <option value="16:9">16:9</option>
            <option value="1:1">1:1</option>
            <option value="4:3">4:3</option>
          </select>
        </label>
        <label>
          <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">一次给几张</span>
          <select
            className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-3 text-sm"
            onChange={(event) => onSettingsChange({ candidateCount: event.target.value })}
            value={settings.candidateCount}
          >
            <option value="3">3 张备选</option>
            <option value="2">2 张备选</option>
            <option value="4">4 张备选</option>
          </select>
        </label>
        {type === "video" ? (
          <label>
            <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">持续时间</span>
            <select
              className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-3 text-sm"
              onChange={(event) => onSettingsChange({ duration: event.target.value })}
              value={settings.duration}
            >
              <option value="10">10 秒</option>
              <option value="15">15 秒</option>
            </select>
          </label>
        ) : (
          <label className="flex min-h-16 cursor-pointer items-end">
            <span className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] bg-[var(--sh-surface-canvas)] text-sm font-medium text-[var(--sh-brand-600)] transition-colors duration-[var(--sh-duration-fast)] hover:border-[var(--sh-brand-300)] hover:bg-[var(--sh-surface-soft)]">
              <ImagePlus aria-hidden="true" className="size-4" />
              {settings.referenceName || "添加参考图"}
            </span>
            <input
              accept="image/*"
              className="sr-only"
              onChange={(event) =>
                onSettingsChange({ referenceName: event.target.files?.[0]?.name ?? "" })
              }
              type="file"
            />
          </label>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Button onClick={onStart} size="lg">
          <Sparkles aria-hidden="true" />
          {config.primaryLabel}
        </Button>
        <Button onClick={onPrompt} variant="secondary">
          查看完整创作要求
        </Button>
        <Button onClick={onAdvanced} variant="quiet">
          <Settings2 aria-hidden="true" />
          画面细节
        </Button>
      </div>
    </section>
  );
}
