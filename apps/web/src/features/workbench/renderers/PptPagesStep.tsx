import {
  Check,
  Image,
  LayoutTemplate,
  MoreHorizontal,
  PencilLine,
  Plus,
  Replace,
  Type,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { PercentSlidePreview } from "@/features/home/components/PercentSlidePreview";
import { NextStepNotice } from "@/features/workbench/components/NextStepNotice";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import {
  getMockDraft,
  saveMockDraft,
  updateMockNodeState,
  useMockRuntime,
} from "@/shared/api/mocks/runtime";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { IconButton } from "@/shared/ui/IconButton";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const pageLabels = [
  "封面",
  "生活中的百分数",
  "百格图里的 37%",
  "百分数表示什么",
  "分数与百分数",
  "我会判断",
  "课堂回望",
];

type SavedPptPages = {
  approved: boolean;
  page: number;
  content: Record<string, string>;
  regeneratedPages: number[];
};

const defaultContent: SavedPptPages["content"] = {
  "page-0-subtitle": "从生活中的数据，看见整体与部分",
  "page-0-title": "认识百分数",
};

export function PptPagesStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const draftKey = `project:${projectId}:lesson:${lessonId}:ppt-pages`;
  const stored = runtime.drafts[draftKey]?.value as Partial<SavedPptPages> | undefined;
  const page =
    typeof stored?.page === "number" && stored.page >= 0 && stored.page < pageLabels.length
      ? stored.page
      : 2;
  const approved = stored?.approved === true;
  const content = { ...defaultContent, ...(stored?.content ?? {}) };
  const regeneratedPages = Array.isArray(stored?.regeneratedPages) ? stored.regeneratedPages : [];
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);
  const [saveState, setSaveState] = useState("已保存");
  const regenerationTimers = useRef(new Set<number>());
  const { openContextDrawer } = useWorkbenchUi();
  useEffect(
    () => () => {
      regenerationTimers.current.forEach((timer) => window.clearTimeout(timer));
      regenerationTimers.current.clear();
    },
    [],
  );
  const persist = (patch: Partial<SavedPptPages>) => {
    const latest = getMockDraft<Partial<SavedPptPages>>(draftKey)?.value;
    return saveMockDraft(
      draftKey,
      {
        approved: latest?.approved ?? approved,
        content: { ...content, ...(latest?.content ?? {}) },
        page: latest?.page ?? page,
        regeneratedPages: latest?.regeneratedPages ?? regeneratedPages,
        ...patch,
      },
      { lessonId, nodeKey: "ppt-pages", projectId },
    );
  };
  const selectPage = (nextPage: number) => persist({ page: nextPage });
  const saveContent = (key: string, value: string) => {
    const latestContent = getMockDraft<Partial<SavedPptPages>>(draftKey)?.value.content;
    persist({ content: { ...content, ...(latestContent ?? {}), [key]: value } });
    setSaveState("已保存");
  };
  const regeneratePage = () => {
    const currentPage = page;
    setSaveState("正在重新生成");
    const timer = window.setTimeout(() => {
      regenerationTimers.current.delete(timer);
      const latestRegeneratedPages =
        getMockDraft<Partial<SavedPptPages>>(draftKey)?.value.regeneratedPages ?? [];
      persist({ regeneratedPages: [...new Set([...latestRegeneratedPages, currentPage])] });
      setSaveState("已重新生成并保存");
    }, 500);
    regenerationTimers.current.add(timer);
  };
  return (
    <div className="min-h-full px-3 py-3 md:px-5 md:py-4">
      <FocusPageHeader
        action={
          approved ? (
            <Button
              onClick={() => {
                persist({ approved: false });
                updateMockNodeState(projectId, lessonId, "ppt-pages", {
                  status: "review_required",
                  title: "制作 PPT 正文",
                });
              }}
              variant="secondary"
            >
              <PencilLine aria-hidden="true" />
              重新编辑 PPT
            </Button>
          ) : (
            <Button
              onClick={() => {
                persist({ approved: true });
                updateMockNodeState(projectId, lessonId, "ppt-pages", {
                  status: "approved",
                  title: "制作 PPT 正文",
                });
              }}
            >
              <Check aria-hidden="true" />
              确认整套 PPT
            </Button>
          )
        }
        eyebrow="当前要做：检查并修改 PPT 正文"
        hideEyebrow
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="认识百分数 · 7 页"
      />
      {approved ? (
        <NextStepNotice
          detail="整套课件已经确认，可以检查并导出课堂文件。"
          label="检查并导出 PPT"
          to={`/app/projects/${projectId}/lessons/${lessonId}/work/ppt-export`}
        />
      ) : null}
      <div className="mt-4 grid gap-3 lg:h-[min(620px,calc(100dvh-300px))] lg:min-h-[420px] lg:grid-cols-[148px_minmax(0,1fr)] lg:overflow-hidden">
        <aside className="hidden space-y-2 overflow-y-auto lg:block">
          {pageLabels.map((label, index) => (
            <button
              aria-pressed={page === index}
              className={`w-full rounded-[var(--sh-radius-sm)] border p-2 text-left ${page === index ? "border-[var(--sh-brand-500)] bg-[var(--sh-brand-50)]" : "border-[var(--sh-line-subtle)] bg-[var(--sh-surface-paper)]"}`}
              key={label}
              onClick={() => selectPage(index)}
              type="button"
            >
              <div className="aspect-video rounded bg-[var(--sh-artifact-paper)] p-2 shadow-sm">
                <div className="h-1.5 w-1/2 rounded bg-[var(--sh-art-green)]" />
                <div className="mt-2 grid grid-cols-5 gap-px">
                  {Array.from({ length: 20 }, (_, cell) => (
                    <span
                      className={`aspect-square ${cell < index * 3 ? "bg-[var(--sh-art-gold)]" : "bg-[var(--sh-art-paper-green)]"}`}
                      key={cell}
                    />
                  ))}
                </div>
              </div>
              <span className="mt-1.5 block truncate px-1 text-xs font-medium text-[var(--sh-ink-default)]">
                {index + 1}. {label}
              </span>
            </button>
          ))}
        </aside>
        <section className="flex min-w-0 flex-col">
          <div className="mb-2 flex min-h-10 flex-nowrap items-center gap-1 overflow-x-auto rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-paper)] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <IconButton
              disabled={approved}
              label="画布设置"
              onClick={() => openContextDrawer("checks")}
            >
              <LayoutTemplate aria-hidden="true" />
            </IconButton>
            <IconButton
              disabled={approved}
              label="替换主视觉"
              onClick={() => openContextDrawer("references")}
            >
              <Image aria-hidden="true" />
            </IconButton>
            <IconButton
              disabled={approved}
              label="文字设置"
              onClick={() => openContextDrawer("prompt")}
            >
              <Type aria-hidden="true" />
            </IconButton>
            <Button
              className="shrink-0"
              disabled={approved}
              onClick={regeneratePage}
              size="sm"
              variant="quiet"
            >
              <Replace aria-hidden="true" />
              重新生成本页
            </Button>
            <span className="sr-only text-xs text-[var(--sh-success)] sm:not-sr-only sm:ml-auto sm:shrink-0">
              第 {page + 1} 页{saveState}
            </span>
            <IconButton
              className="ml-auto shrink-0 sm:ml-0"
              label="更多页面操作"
              onClick={() => openContextDrawer("history")}
            >
              <MoreHorizontal aria-hidden="true" />
            </IconButton>
          </div>
          <div
            className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-2 md:p-3"
            data-testid="ppt-canvas-stage"
          >
            <div
              className="aspect-video w-full lg:h-full lg:max-h-full lg:w-auto lg:max-w-full"
              data-testid="ppt-slide-frame"
            >
              {page === 0 ? (
                <div className="aspect-video rounded-[var(--sh-radius-sm)] bg-[var(--sh-art-navy)] p-[8%] text-white shadow-[var(--sh-shadow-floating)]">
                  <p className="text-sm [color:var(--sh-artifact-on-dark-muted)]">六年级数学</p>
                  <h2
                    aria-label="封面标题"
                    contentEditable={!approved}
                    suppressContentEditableWarning
                    className="mt-3 text-[clamp(1.4rem,3vw,2.5rem)] font-bold [color:var(--sh-artifact-on-dark)] outline-none focus:bg-white/10"
                    onBlur={(event) => saveContent("page-0-title", event.currentTarget.textContent)}
                    onInput={() => setSaveState("有未保存修改")}
                  >
                    {content["page-0-title"]}
                  </h2>
                  <p
                    aria-label="封面副标题"
                    contentEditable={!approved}
                    suppressContentEditableWarning
                    className="mt-4 text-base [color:var(--sh-artifact-on-dark-muted)] outline-none focus:bg-white/10"
                    onBlur={(event) =>
                      saveContent("page-0-subtitle", event.currentTarget.textContent)
                    }
                    onInput={() => setSaveState("有未保存修改")}
                  >
                    {content["page-0-subtitle"]}
                  </p>
                </div>
              ) : page === 2 ? (
                <PercentSlidePreview />
              ) : (
                <div className="relative aspect-video rounded-[var(--sh-radius-sm)] bg-[var(--sh-artifact-paper)] p-[7%] text-[var(--sh-artifact-ink)] shadow-[var(--sh-shadow-floating)]">
                  <p className="text-sm font-semibold [color:var(--sh-art-green)]">
                    {pageLabels[page]}
                  </p>
                  <h2
                    aria-label={`第 ${String(page + 1)} 页正文`}
                    contentEditable={!approved}
                    suppressContentEditableWarning
                    className="mt-4 max-w-[60%] text-[clamp(1.2rem,2.4vw,2rem)] font-bold [color:var(--sh-artifact-ink)] outline-none focus:bg-[var(--sh-art-paper-green)]"
                    onBlur={(event) =>
                      saveContent(`page-${String(page)}-body`, event.currentTarget.textContent)
                    }
                    onInput={() => setSaveState("有未保存修改")}
                  >
                    {content[`page-${String(page)}-body`] ?? "百分数表示一个数是另一个数的百分之几"}
                  </h2>
                  <div className="absolute bottom-[12%] right-[8%] grid w-[32%] grid-cols-10 gap-0.5">
                    {Array.from({ length: 100 }, (_, index) => (
                      <span
                        className={`aspect-square ${index < 37 ? "bg-[var(--sh-art-gold)]" : "bg-[var(--sh-art-paper-green)]"}`}
                        key={index}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <button
            className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] text-sm font-semibold text-[var(--sh-brand-600)] lg:hidden"
            aria-expanded={mobilePagesOpen}
            onClick={() => setMobilePagesOpen((value) => !value)}
            type="button"
          >
            <Plus aria-hidden="true" className="size-4" />
            选择其他页面
          </button>
          {mobilePagesOpen ? (
            <div className="mt-2 flex gap-2 overflow-x-auto pb-2 lg:hidden">
              {pageLabels.map((label, index) => (
                <button
                  aria-pressed={page === index}
                  className={`min-h-10 shrink-0 rounded-[var(--sh-radius-sm)] border px-3 text-sm ${page === index ? "border-[var(--sh-brand-500)] bg-[var(--sh-brand-50)]" : "border-[var(--sh-line-subtle)] bg-[var(--sh-surface-paper)]"}`}
                  key={label}
                  onClick={() => {
                    selectPage(index);
                    setMobilePagesOpen(false);
                  }}
                  type="button"
                >
                  {index + 1}. {label}
                </button>
              ))}
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
