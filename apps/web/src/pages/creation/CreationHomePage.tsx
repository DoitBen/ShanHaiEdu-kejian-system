import { ArrowRight, Clock3, PackageOpen, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { studioRegistry } from "@/features/creation-studio/registry";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
import { taskItems } from "@/shared/data/mockData";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

export function CreationHomePage() {
  const studios = Object.values(studioRegistry);
  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-5 py-8 md:px-10 lg:px-16">
      <FocusPageHeader
        description="从一张教学图到一段课堂视频，选一种开始；项目里没做完的作品也会放在这里。"
        eyebrow="创作中心"
        title="今天想创作什么"
      />
      <section className="flex flex-col gap-4 rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-brand-50)] p-5 shadow-[var(--sh-shadow-card)] sm:flex-row sm:items-center">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--sh-surface-elevated)] text-[var(--sh-brand-600)] shadow-[var(--sh-shadow-card)]">
          <Sparkles aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-[var(--sh-ink-strong)]">
            第一次使用？建议先画一张教学图片
          </p>
          <p className="mt-1 text-sm leading-6 text-[var(--sh-ink-default)]">
            说清楚课堂上想展示什么，我们会准备几张作品供你挑选；满意后再保存到项目。
          </p>
        </div>
        <Link
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-[var(--sh-radius-md)] bg-[var(--sh-brand-700)] bg-[image:var(--sh-action-gradient)] px-4 text-sm font-medium text-white shadow-[0_4px_12px_rgb(166_139_110_/_25%)] transition-[box-shadow,transform] duration-[var(--sh-duration-fast)] hover:-translate-y-0.5 hover:shadow-[var(--sh-shadow-hover)] active:translate-y-px"
          to="/app/creation/images"
        >
          去画一张
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
      <section className="grid gap-5 md:grid-cols-3">
        {studios.map((studio, index) => {
          const Icon = studio.icon;
          return (
            <Link
              className="group overflow-hidden rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] shadow-[var(--sh-shadow-card)] transition-[border-color,box-shadow,transform] duration-[var(--sh-duration-normal)] hover:-translate-y-0.5 hover:border-[var(--sh-brand-300)] hover:shadow-[var(--sh-shadow-hover)]"
              key={studio.type}
              to={`/app/creation/${studio.path}`}
            >
              <div className="p-4">
                <CreativeResultVisual type={studio.type} variant={index} />
              </div>
              <div className="flex items-start gap-4 px-5 pb-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-lg text-[var(--sh-ink-strong)]">
                    {studio.entryTitle}
                  </strong>
                  <span className="mt-1 block text-sm text-[var(--sh-ink-muted)]">
                    {studio.description}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-2 size-5 shrink-0 text-[var(--sh-ink-faint)] transition-transform group-hover:translate-x-1"
                />
              </div>
            </Link>
          );
        })}
      </section>
      <section className="grid gap-6 lg:grid-cols-[1fr_0.82fr]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-[var(--sh-ink-strong)]">项目里等你继续的作品</h2>
            <span className="rounded-full bg-[var(--sh-warning-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--sh-warning)]">
              4 项
            </span>
          </div>
          <Link
            className="flex items-start gap-4 rounded-[var(--sh-radius-lg)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] p-5 shadow-[var(--sh-shadow-card)] transition-[border-color,box-shadow,transform] duration-[var(--sh-duration-normal)] hover:-translate-y-0.5 hover:border-[var(--sh-brand-300)] hover:shadow-[var(--sh-shadow-hover)]"
            to="/app/creation/batches/video-assets-01960000"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)] text-[var(--sh-success)]">
              <PackageOpen aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <strong className="text-[var(--sh-ink-strong)]">果汁标签侦探 · 视频图片资产</strong>
              <span className="mt-1 block text-sm text-[var(--sh-ink-muted)]">
                已准备画面风格和参考图，还有 4 个画面等你完成
              </span>
              <span className="mt-3 flex items-center gap-1.5 text-xs text-[var(--sh-ink-faint)]">
                <Clock3 aria-hidden="true" className="size-3.5" />
                来自“认识百分数”第 1 课时
              </span>
            </span>
            <ArrowRight aria-hidden="true" className="mt-3 size-5 text-[var(--sh-brand-600)]" />
          </Link>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-bold text-[var(--sh-ink-strong)]">正在制作</h2>
          <div className="space-y-3">
            {taskItems.slice(1).map((task) => (
              <div
                className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] p-4 shadow-[var(--sh-shadow-card)]"
                key={task.id}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">
                      {task.title}
                    </p>
                    <p className="mt-1 text-xs text-[var(--sh-ink-muted)]">{task.detail}</p>
                  </div>
                  <StatusBadge status={task.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-[var(--sh-ink-strong)]">
          <Sparkles aria-hidden="true" className="size-5 text-[var(--sh-brand-600)]" />
          最近作品
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["image", "presentation", "image", "video"].map((type, index) => (
            <article
              className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] p-3 shadow-[var(--sh-shadow-card)] transition-[box-shadow,transform] duration-[var(--sh-duration-normal)] hover:-translate-y-0.5 hover:shadow-[var(--sh-shadow-hover)]"
              key={`${type}-${String(index)}`}
            >
              <CreativeResultVisual
                type={type as "image" | "presentation" | "video"}
                variant={index % 3}
              />
              <p className="mt-3 text-sm font-semibold text-[var(--sh-ink-strong)]">
                {["果汁标签插图", "认识百分数第 3 页", "百格窗示意图", "课堂导入片段"][index]}
              </p>
              <p className="mt-1 text-xs text-[var(--sh-ink-faint)]">今天</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
