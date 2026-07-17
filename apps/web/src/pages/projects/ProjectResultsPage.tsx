import * as Tabs from "@radix-ui/react-tabs";
import {
  Download,
  FileCheck2,
  History,
  MoreHorizontal,
  Presentation,
  Replace,
  Video,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  artifactPreviewRegistry,
  type ArtifactType,
} from "@/features/project-results/artifactPreviewRegistry";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { IconButton } from "@/shared/ui/IconButton";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const assets: Array<{
  id: string;
  type: ArtifactType;
  title: string;
  use: string;
  lesson: string;
}> = [
  {
    id: "a1",
    type: "image",
    title: "三瓶果汁主视觉",
    use: "PPT 第 2 页主视觉",
    lesson: "第 1 课时",
  },
  { id: "a2", type: "ppt_page", title: "百格图里的 37%", use: "PPT 第 3 页", lesson: "第 1 课时" },
  {
    id: "a3",
    type: "video",
    title: "镜头 1 · 果汁落桌",
    use: "导入视频已采用片段",
    lesson: "第 1 课时",
  },
  { id: "a4", type: "audio", title: "场次 1 旁白", use: "导入视频旁白", lesson: "第 1 课时" },
  { id: "a5", type: "document", title: "课堂导入设计附录", use: "教案附录", lesson: "第 1 课时" },
  {
    id: "a6",
    type: "image",
    title: "百格光窗视觉稿",
    use: "项目通用教学图片",
    lesson: "第 1 课时",
  },
];

const filters: Array<{ value: "all" | ArtifactType; label: string }> = [
  { value: "all", label: "全部" },
  { value: "image", label: "教学图片" },
  { value: "ppt_page", label: "PPT 页面" },
  { value: "video", label: "视频镜头" },
  { value: "audio", label: "音频字幕" },
  { value: "document", label: "文档" },
];

export function ProjectResultsPage() {
  const [filter, setFilter] = useState<"all" | ArtifactType>("all");
  const [selectedId, setSelectedId] = useState("a1");
  const visible = useMemo(
    () => (filter === "all" ? assets : assets.filter((asset) => asset.type === filter)),
    [filter],
  );
  const selected = assets.find((asset) => asset.id === selectedId) ?? assets[0];
  const SelectedPreview = selected
    ? artifactPreviewRegistry[selected.type]
    : artifactPreviewRegistry.image;
  const resultCards = [
    { title: "教案", detail: "第 1 课时 · 已确认", icon: FileCheck2, status: "approved" as const },
    {
      title: "PPT",
      detail: "7 页 · 等待最终确认",
      icon: Presentation,
      status: "review_required" as const,
    },
    { title: "课堂导入视频", detail: "00:55 · 制作中", icon: Video, status: "running" as const },
  ];
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 lg:px-16">
      <FocusPageHeader
        description="这里只展示已保存到项目的当前作品和历史版本；未采用候选不会出现。"
        title="素材与成果"
      />
      <section className="mt-7 grid gap-4 md:grid-cols-3">
        {resultCards.map(({ detail, icon: Icon, status, title }) => (
          <article
            className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5"
            key={title}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="grid size-11 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <StatusBadge status={status} />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-[var(--sh-ink-strong)]">{title}</h2>
            <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">{detail}</p>
            <Button className="mt-5" size="sm" variant="secondary">
              查看当前成果
            </Button>
          </article>
        ))}
      </section>
      <section className="mt-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[var(--sh-ink-strong)]">项目素材</h2>
            <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">按课时、类型和使用位置查看。</p>
          </div>
          <label className="text-sm">
            <span className="sr-only">按课时筛选</span>
            <select className="min-h-10 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
              <option>全部课时</option>
              <option>第 1 课时</option>
              <option>第 2 课时</option>
            </select>
          </label>
        </div>
        <Tabs.Root
          className="mt-4"
          onValueChange={(value) => setFilter(value as "all" | ArtifactType)}
          value={filter}
        >
          <Tabs.List
            aria-label="素材类型"
            className="flex gap-1 overflow-x-auto border-b border-[var(--sh-line-subtle)]"
          >
            {filters.map((item) => (
              <Tabs.Trigger
                className="shrink-0 border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-[var(--sh-ink-muted)] data-[state=active]:border-[var(--sh-brand-500)] data-[state=active]:text-[var(--sh-ink-strong)]"
                key={item.value}
                value={item.value}
              >
                {item.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>
        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((asset) => {
              const Preview = artifactPreviewRegistry[asset.type];
              return (
                <button
                  aria-pressed={selectedId === asset.id}
                  className={`rounded-[var(--sh-radius-sm)] border bg-white p-3 text-left ${selectedId === asset.id ? "border-[var(--sh-brand-500)]" : "border-[var(--sh-line-subtle)] hover:border-[var(--sh-brand-300)]"}`}
                  key={asset.id}
                  onClick={() => setSelectedId(asset.id)}
                  type="button"
                >
                  <Preview />
                  <h3 className="mt-3 truncate text-sm font-semibold text-[var(--sh-ink-strong)]">
                    {asset.title}
                  </h3>
                  <p className="mt-1 truncate text-xs text-[var(--sh-ink-muted)]">{asset.use}</p>
                </button>
              );
            })}
          </div>
          {selected ? (
            <aside className="h-fit rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5 xl:sticky xl:top-20">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[var(--sh-brand-600)]">当前采用版本</p>
                  <h2 className="mt-1 font-semibold text-[var(--sh-ink-strong)]">
                    {selected.title}
                  </h2>
                </div>
                <IconButton label="更多素材操作">
                  <MoreHorizontal aria-hidden="true" />
                </IconButton>
              </div>
              <div className="mt-4">
                <SelectedPreview />
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[var(--sh-ink-muted)]">使用位置</dt>
                  <dd className="mt-1 text-[var(--sh-ink-strong)]">{selected.use}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--sh-ink-muted)]">来源</dt>
                  <dd className="mt-1 text-[var(--sh-ink-strong)]">
                    {selected.lesson} · 创作中心保存
                  </dd>
                </div>
              </dl>
              <div className="mt-5 grid gap-2">
                <Button>
                  <Replace aria-hidden="true" />
                  替换当前版本
                </Button>
                <Button variant="secondary">
                  <Download aria-hidden="true" />
                  下载
                </Button>
                <Button variant="quiet">
                  <History aria-hidden="true" />
                  查看历史版本
                </Button>
              </div>
            </aside>
          ) : null}
        </div>
      </section>
    </div>
  );
}
