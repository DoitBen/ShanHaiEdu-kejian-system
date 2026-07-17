import { AlertTriangle, CheckCircle2, GripVertical, Plus, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";

const steps = [
  "教材解析",
  "课时划分",
  "教案生成",
  "独立创意",
  "最小课程锚定",
  "PPT 制作",
  "导入视频制作",
  "项目交付",
];

export function AdminWorkflowsPage() {
  const [selected, setSelected] = useState(2);
  const [checked, setChecked] = useState(false);
  return (
    <div className="p-5 md:p-8">
      <FocusPageHeader
        action={
          <Button>
            <Save aria-hidden="true" />
            保存草稿
          </Button>
        }
        description="第一阶段使用清晰步骤编排。发布前检查依赖、循环、缺失能力包和测试项目。"
        title="工作流"
      />
      <div className="mt-7 grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-3">
          <div className="mb-3 flex items-center justify-between px-2">
            <h2 className="font-semibold text-[var(--sh-ink-strong)]">课件项目流程</h2>
            <button
              aria-label="增加步骤"
              className="grid size-9 place-items-center rounded-md hover:bg-[var(--sh-surface-soft)]"
              type="button"
            >
              <Plus aria-hidden="true" className="size-4" />
            </button>
          </div>
          {steps.map((step, index) => (
            <button
              aria-pressed={selected === index}
              className={`mb-1 flex min-h-11 w-full items-center gap-2 rounded-[var(--sh-radius-sm)] px-3 text-left text-sm ${selected === index ? "bg-[var(--sh-brand-50)] font-semibold text-[var(--sh-brand-700)]" : "text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)]"}`}
              key={step}
              onClick={() => setSelected(index)}
              type="button"
            >
              <GripVertical aria-hidden="true" className="size-4 text-[var(--sh-ink-faint)]" />
              <span className="grid size-6 place-items-center rounded-full bg-white text-xs">
                {index + 1}
              </span>
              {step}
            </button>
          ))}
        </aside>
        <section className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5 md:p-7">
          <p className="text-sm font-semibold text-[var(--sh-brand-600)]">步骤 {selected + 1}</p>
          <h2 className="mt-1 text-xl font-bold text-[var(--sh-ink-strong)]">{steps[selected]}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label>
              <span className="text-sm font-semibold">能力包</span>
              <select className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
                <option>小学数学教案生成</option>
                <option>课程锚点生成</option>
                <option>PPT 页面设计</option>
              </select>
            </label>
            <label>
              <span className="text-sm font-semibold">人工确认</span>
              <select className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
                <option>强制确认</option>
                <option>按策略确认</option>
                <option>无需确认</option>
              </select>
            </label>
            <label>
              <span className="text-sm font-semibold">预算上限</span>
              <input
                className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] px-3"
                defaultValue="8.00"
              />
            </label>
            <label>
              <span className="text-sm font-semibold">失败重试</span>
              <select className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
                <option>最多 2 次</option>
                <option>不自动重试</option>
                <option>最多 3 次</option>
              </select>
            </label>
          </div>
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold">允许读取的上下文</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {["批准课时范围", "教材页码证据", "批准教案", "教师偏好"].map((item) => (
                <label
                  className="flex items-center gap-2 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-3 text-sm"
                  key={item}
                >
                  <input defaultChecked={item !== "批准教案"} type="checkbox" />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-7 border-t border-[var(--sh-line-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {checked ? (
                <span className="flex items-center gap-2 text-sm font-semibold text-[var(--sh-success)]">
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                  依赖、循环、能力包和测试项目检查通过
                </span>
              ) : (
                <span className="flex items-center gap-2 text-sm text-[var(--sh-ink-muted)]">
                  <AlertTriangle aria-hidden="true" className="size-4 text-[var(--sh-warning)]" />
                  发布前必须完成工作流检查
                </span>
              )}
              <Button className="ml-auto" onClick={() => setChecked(true)} variant="secondary">
                运行发布检查
              </Button>
              <Button disabled={!checked}>发布新版本</Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
