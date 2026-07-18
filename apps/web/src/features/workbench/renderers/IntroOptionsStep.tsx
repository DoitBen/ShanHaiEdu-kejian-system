import * as Tabs from "@radix-ui/react-tabs";
import { Check, ChevronRight, Clock3, Edit3, Info, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { introOptions } from "@/features/intro-options/data";
import type { IntroCategory, IntroOption } from "@/features/intro-options/model";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { NextStepNotice } from "@/features/workbench/components/NextStepNotice";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import { requiredItem } from "@/shared/lib/requiredItem";
import { saveMockDraft, updateMockNodeState, useMockRuntime } from "@/shared/api/mocks/runtime";

const categories: Array<{ value: "all" | IntroCategory; label: string }> = [
  { value: "all", label: "全部 9 套" },
  { value: "science", label: "科普" },
  { value: "application", label: "应用" },
  { value: "story", label: "故事" },
];

function OptionCard({
  active,
  onSelect,
  option,
}: {
  active: boolean;
  onSelect: () => void;
  option: IntroOption;
}) {
  const categoryLabel =
    option.category === "science" ? "科普" : option.category === "application" ? "应用" : "故事";
  return (
    <button
      aria-label={`选择${categoryLabel}方案：${option.title}`}
      aria-pressed={active}
      className={`w-full rounded-[var(--sh-radius-md)] border p-4 text-left transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 ${active ? "border-[var(--sh-brand-500)] bg-[var(--sh-brand-50)] shadow-[var(--sh-shadow-card)]" : "border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] hover:border-[var(--sh-brand-300)]"}`}
      onClick={onSelect}
      type="button"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-[var(--sh-surface-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--sh-brand-600)]">
          {categoryLabel}
        </span>
        <strong className="text-lg text-[var(--sh-brand-600)]">
          {option.score}
          <span className="ml-0.5 text-xs font-medium text-[var(--sh-ink-faint)]">分</span>
        </strong>
      </div>
      <h3 className="mt-4 font-semibold text-[var(--sh-ink-strong)]">{option.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--sh-ink-muted)]">
        {option.concept}
      </p>
      <div className="mt-4 flex items-center justify-between text-xs text-[var(--sh-ink-faint)]">
        <span className="flex items-center gap-1">
          <Clock3 aria-hidden="true" className="size-3.5" />约 {option.duration} 秒
        </span>
        <span className="flex items-center gap-1 font-semibold text-[var(--sh-brand-600)]">
          查看详情
          <ChevronRight aria-hidden="true" className="size-3.5" />
        </span>
      </div>
    </button>
  );
}

export function IntroOptionsStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const { openContextDrawer } = useWorkbenchUi();
  const [filter, setFilter] = useState<"all" | IntroCategory>("all");
  const draftKey = `project:${projectId}:lesson:${lessonId}:intro-options`;
  const stored = runtime.drafts[draftKey]?.value as
    { adopted?: boolean; selectedKey?: string } | undefined;
  const selected =
    introOptions.find((option) => option.key === stored?.selectedKey) ??
    requiredItem(introOptions, 0, "默认课堂导入方案");
  const adopted = stored?.adopted === true;
  const saveSelection = (option: IntroOption, nextAdopted: boolean) => {
    saveMockDraft(
      draftKey,
      { adopted: nextAdopted, selectedKey: option.key },
      { lessonId, nodeKey: "intro-options", projectId },
    );
    updateMockNodeState(projectId, lessonId, "intro-options", {
      status: nextAdopted ? "approved" : "review_required",
      title: "选择课堂导入",
    });
  };
  const visible = useMemo(
    () =>
      filter === "all" ? introOptions : introOptions.filter((option) => option.category === filter),
    [filter],
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button disabled={adopted} onClick={() => saveSelection(selected, true)} size="lg">
            <Check aria-hidden="true" />
            {adopted ? "已选择此方案" : "采用这套方案并继续"}
          </Button>
        }
        description="选择只决定课堂导入视频，不影响教案通过和 PPT 制作。"
        eyebrow="当前要做：从三类九套中选择课堂导入"
        status={<StatusBadge status={adopted ? "approved" : "review_required"} />}
        title="课堂导入设计"
      />
      {adopted ? (
        <NextStepNotice
          detail="课堂导入方案已经选好，可以把它写成完整故事。"
          label="编写母版剧本"
          to={`/app/projects/${projectId}/lessons/${lessonId}/work/master-script`}
        />
      ) : null}
      <div className="mt-5 flex items-start gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-4 py-3 text-sm text-[var(--sh-ink-default)]">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--sh-brand-600)]" />
        这些方案先独立创作，再只补充一个最小课程回接。视频会停在课堂首问之前，不提前讲授结论。
      </div>
      <div className="mt-6 grid min-h-[640px] gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section>
          <Tabs.Root
            onValueChange={(value) => setFilter(value as "all" | IntroCategory)}
            value={filter}
          >
            <Tabs.List
              aria-label="方案类别"
              className="mb-4 inline-flex rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-1"
            >
              {categories.map((category) => (
                <Tabs.Trigger
                  className="min-h-9 rounded-md px-3 text-sm font-medium text-[var(--sh-ink-muted)] data-[state=active]:bg-[var(--sh-surface-elevated)] data-[state=active]:text-[var(--sh-ink-strong)] data-[state=active]:shadow-sm"
                  key={category.value}
                  value={category.value}
                >
                  {category.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </Tabs.Root>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2">
            {visible.map((option) => (
              <OptionCard
                active={selected.key === option.key}
                key={option.key}
                onSelect={() => saveSelection(option, false)}
                option={option}
              />
            ))}
          </div>
        </section>
        <aside className="h-fit rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-5 shadow-[var(--sh-shadow-card)] xl:sticky xl:top-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[var(--sh-brand-600)]">
                推荐度 {selected.score} 分
              </p>
              <h2 className="mt-1 text-xl font-bold text-[var(--sh-ink-strong)]">
                {selected.title}
              </h2>
            </div>
            <button
              aria-label="编辑方案"
              className="grid size-10 place-items-center rounded-[var(--sh-radius-sm)] text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)]"
              onClick={() => openContextDrawer("prompt")}
              type="button"
            >
              <Edit3 aria-hidden="true" className="size-4" />
            </button>
          </div>
          <div className="mt-5 space-y-5 text-sm">
            <section>
              <h3 className="font-semibold text-[var(--sh-ink-strong)]">独立创意</h3>
              <p className="mt-1 leading-6 text-[var(--sh-ink-muted)]">{selected.concept}</p>
            </section>
            <section>
              <h3 className="font-semibold text-[var(--sh-ink-strong)]">开场钩子</h3>
              <p className="mt-1 leading-6 text-[var(--sh-ink-muted)]">{selected.hook}</p>
            </section>
            <section className="rounded-[var(--sh-radius-sm)] bg-[var(--sh-warning-soft)] p-4">
              <h3 className="flex items-center gap-2 font-semibold text-[var(--sh-ink-strong)]">
                <Sparkles aria-hidden="true" className="size-4 text-[var(--sh-warning)]" />
                最小课程回接
              </h3>
              <p className="mt-2 leading-6 text-[var(--sh-ink-default)]">{selected.courseAnchor}</p>
            </section>
            <section>
              <h3 className="font-semibold text-[var(--sh-ink-strong)]">课堂首问</h3>
              <p className="mt-1 leading-6 text-[var(--sh-ink-muted)]">{selected.firstQuestion}</p>
            </section>
            <section>
              <h3 className="font-semibold text-[var(--sh-ink-strong)]">交接时刻</h3>
              <p className="mt-1 leading-6 text-[var(--sh-ink-muted)]">{selected.handoff}</p>
            </section>
            <section>
              <h3 className="font-semibold text-[var(--sh-danger)]">视频不得提前讲授</h3>
              <ul className="mt-1 list-inside list-disc text-[var(--sh-ink-muted)]">
                {selected.mustNotPreteach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="border-t border-[var(--sh-line-subtle)] pt-4">
              <h3 className="font-semibold text-[var(--sh-ink-strong)]">推荐理由</h3>
              <p className="mt-1 leading-6 text-[var(--sh-ink-muted)]">{selected.reason}</p>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}
