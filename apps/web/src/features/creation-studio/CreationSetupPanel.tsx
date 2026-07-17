import { ImagePlus, Settings2, Sparkles } from "lucide-react";
import { useState } from "react";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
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
  const [selectedInspiration, setSelectedInspiration] = useState(0);

  return (
    <section aria-label="开始创作">
      <div className="mx-auto grid max-w-[824px] gap-4 lg:grid-cols-[488px_320px] lg:items-start">
        <div
          className="rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-soft)] p-4 shadow-[var(--sh-shadow-card)]"
          data-testid="creation-preview-panel"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[var(--sh-brand-700)]">你的画布</p>
              <p className="mt-0.5 text-sm font-medium text-[var(--sh-ink-strong)]">
                先看示例，再描述想要的课堂画面
              </p>
            </div>
            <span className="rounded-full bg-[var(--sh-surface-elevated)] px-2.5 py-1 text-xs text-[var(--sh-ink-muted)] shadow-[var(--sh-shadow-card)]">
              {settings.ratio}
            </span>
          </div>
          <div className="relative mx-auto w-full max-w-[448px]" data-testid="creation-main-visual">
            <span className="absolute inset-3 translate-x-3 translate-y-3 rounded-[var(--sh-radius-md)] bg-[var(--sh-accent-rose-soft)] shadow-[var(--sh-shadow-card)]" />
            <span className="absolute inset-1 -translate-x-1 translate-y-1 rounded-[var(--sh-radius-md)] bg-[var(--sh-brand-100)] shadow-[var(--sh-shadow-card)]" />
            <div className="relative overflow-hidden rounded-[var(--sh-radius-md)] border-[6px] border-[var(--sh-surface-elevated)] bg-[var(--sh-surface-elevated)] shadow-[var(--sh-shadow-floating)]">
              <CreativeResultVisual
                ratio={settings.ratio}
                type={type}
                variant={selectedInspiration}
              />
            </div>
            <span className="absolute bottom-4 left-4 rounded-full bg-[var(--sh-surface-elevated)]/92 px-3 py-1.5 text-xs font-medium text-[var(--sh-brand-700)] shadow-[var(--sh-shadow-card)] backdrop-blur-sm">
              课堂作品示例
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2" aria-label="画面灵感">
            {[0, 1, 2].map((variant) => (
              <button
                aria-label={`画面灵感 ${String(variant + 1)}`}
                aria-pressed={selectedInspiration === variant}
                className={`overflow-hidden rounded-[var(--sh-radius-sm)] border-2 bg-[var(--sh-surface-elevated)] p-1 transition-[border-color,transform] hover:-translate-y-0.5 ${selectedInspiration === variant ? "border-[var(--sh-brand-500)]" : "border-[var(--sh-surface-elevated)]"}`}
                key={variant}
                onClick={() => setSelectedInspiration(variant)}
                type="button"
              >
                <CreativeResultVisual
                  ratio={type === "image" ? "4:3" : undefined}
                  type={type}
                  variant={variant}
                />
              </button>
            ))}
          </div>
        </div>

        <aside
          aria-label="创作设置"
          className="rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-elevated)] p-4 shadow-[var(--sh-shadow-card)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[var(--sh-brand-600)]">
                先从这一步开始 · 描述想法
              </p>
              <h2 className="mt-0.5 text-lg font-semibold">{config.entryTitle}</h2>
            </div>
            <span className="grid size-10 place-items-center rounded-[var(--sh-radius-md)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-700)]">
              <Icon aria-hidden="true" className="size-5" />
            </span>
          </div>

          <label className="mt-4 block">
            <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">
              {descriptionLabel}
            </span>
            <textarea
              className="mt-2 min-h-28 w-full resize-y rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] p-3 text-sm leading-6 outline-none transition-[border-color,box-shadow] hover:border-[var(--sh-line-strong)] focus:border-[var(--sh-brand-500)] focus:shadow-[var(--sh-shadow-focus)]"
              onChange={(event) => onDescriptionChange(event.target.value)}
              value={description}
            />
          </label>
          <div aria-label="课堂创作建议" className="mt-2 flex flex-wrap gap-2">
            {teacherPromptSuggestions[type].slice(0, 3).map((suggestion) => (
              <button
                className="min-h-8 shrink-0 rounded-full border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-2.5 text-xs font-medium text-[var(--sh-brand-700)] hover:border-[var(--sh-brand-300)] hover:bg-[var(--sh-surface-elevated)]"
                key={suggestion.label}
                onClick={() =>
                  onDescriptionChange(appendTeacherSuggestion(description, suggestion))
                }
                type="button"
              >
                + {suggestion.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <label>
              <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">画面风格</span>
              <select
                className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-2.5 text-sm"
                onChange={(event) => onSettingsChange({ style: event.target.value })}
                value={settings.style}
              >
                <option value="paper">纸艺微缩</option>
                <option value="illustration">清透插画</option>
                <option value="clay">柔和黏土</option>
              </select>
            </label>
            <label>
              <span className="text-xs font-semibold text-[var(--sh-ink-muted)]">比例</span>
              <select
                className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-2.5 text-sm"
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
                className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-2.5 text-sm"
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
                  className="mt-1 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] px-2.5 text-sm"
                  onChange={(event) => onSettingsChange({ duration: event.target.value })}
                  value={settings.duration}
                >
                  <option value="10">10 秒</option>
                  <option value="15">15 秒</option>
                </select>
              </label>
            ) : (
              <label className="flex cursor-pointer items-end">
                <span className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] text-xs font-medium text-[var(--sh-brand-700)] hover:bg-[var(--sh-brand-50)]">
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

          <div className="mt-4 rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] px-3 py-2 text-xs leading-5 text-[var(--sh-ink-default)]">
            <strong className="text-[var(--sh-brand-700)]">接下来：</strong>
            写好画面后开始创作，再从几张作品里挑最合适的一张。
          </div>
          <div className="mt-4 space-y-2">
            <Button className="w-full" onClick={onStart} size="lg">
              <Sparkles aria-hidden="true" />
              {config.primaryLabel}
            </Button>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button onClick={onPrompt} variant="secondary">
                查看完整创作要求
              </Button>
              <Button onClick={onAdvanced} variant="quiet">
                <Settings2 aria-hidden="true" />
                画面细节
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
