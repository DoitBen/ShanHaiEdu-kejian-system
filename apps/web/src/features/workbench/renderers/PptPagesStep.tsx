import {
  BookOpen,
  ArrowRight,
  Check,
  CheckCircle2,
  MoreHorizontal,
  PencilLine,
  Plus,
  Replace,
  Settings2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PercentSlidePreview } from "@/features/home/components/PercentSlidePreview";
import { WorkbenchPageFrame } from "@/features/workbench/components/WorkbenchPageFrame";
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
  pageRevisions: Record<string, number>;
  regeneratedPages: number[];
};

const defaultContent: SavedPptPages["content"] = {
  "page-0-subtitle": "从生活中的数据，看见整体与部分",
  "page-0-title": "认识百分数",
};

function regeneratedContent(page: number, revision: number) {
  if (page === 0) {
    return {
      "page-0-subtitle":
        revision % 2 === 0 ? "从课堂问题出发，读懂整体与部分" : "从果汁标签出发，读懂整体与部分",
    };
  }
  if (page === 2) return {};
  return {
    [`page-${String(page)}-body`]:
      revision % 2 === 0
        ? "先观察图中的整体与部分，再用一句话解释这个百分数"
        : "从生活数据中找到部分与整体的关系，并说出判断理由",
  };
}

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
  const pageRevisions = stored?.pageRevisions ?? {};
  const regeneratedPages = Array.isArray(stored?.regeneratedPages) ? stored.regeneratedPages : [];
  const pageRevision = pageRevisions[String(page)] ?? 0;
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
        pageRevisions: latest?.pageRevisions ?? pageRevisions,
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
      const latestDraft = getMockDraft<Partial<SavedPptPages>>(draftKey)?.value;
      const nextRevision = (latestDraft?.pageRevisions?.[String(currentPage)] ?? 0) + 1;
      persist({
        content: {
          ...content,
          ...(latestDraft?.content ?? {}),
          ...regeneratedContent(currentPage, nextRevision),
        },
        pageRevisions: {
          ...pageRevisions,
          ...(latestDraft?.pageRevisions ?? {}),
          [String(currentPage)]: nextRevision,
        },
        regeneratedPages: [...new Set([...latestRegeneratedPages, currentPage])],
      });
      setSaveState("已重新生成并保存");
    }, 500);
    regenerationTimers.current.add(timer);
  };
  return (
    <WorkbenchPageFrame width="wide">
      <FocusPageHeader
        action={
          approved ? (
            <>
              <Button
                aria-label="重新编辑 PPT"
                onClick={() => {
                  persist({ approved: false });
                  updateMockNodeState(projectId, lessonId, "ppt-pages", {
                    status: "review_required",
                    title: "制作 PPT 正文",
                  });
                }}
                size="md"
                variant="secondary"
              >
                <PencilLine aria-hidden="true" />
                重新编辑
              </Button>
              <Button asChild size="md">
                <Link to={`/app/projects/${projectId}/lessons/${lessonId}/work/ppt-export`}>
                  检查并导出
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </>
          ) : (
            <Button
              onClick={() => {
                persist({ approved: true });
                updateMockNodeState(projectId, lessonId, "ppt-pages", {
                  status: "approved",
                  title: "制作 PPT 正文",
                });
              }}
              size="md"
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
      <div className="mt-3 grid gap-3 lg:h-[max(420px,min(680px,calc(100dvh-255px)))] lg:min-h-0 lg:grid-cols-[116px_minmax(0,1fr)] lg:overflow-hidden">
        <aside className="hidden space-y-1.5 overflow-y-auto lg:block">
          {pageLabels.map((label, index) => (
            <button
              aria-pressed={page === index}
              className={`w-full rounded-[var(--sh-radius-sm)] border p-1.5 text-left ${page === index ? "border-[var(--sh-brand-500)] bg-[var(--sh-brand-50)]" : "border-[var(--sh-line-subtle)] bg-[var(--sh-surface-paper)]"}`}
              key={label}
              onClick={() => selectPage(index)}
              title={label}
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
          <div className="mb-1.5 flex min-h-9 flex-nowrap items-center gap-1 overflow-x-auto rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-[var(--sh-surface-paper)] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <IconButton
              disabled={approved}
              label="查看检查结果"
              onClick={() => openContextDrawer("checks")}
            >
              <CheckCircle2 aria-hidden="true" />
            </IconButton>
            <IconButton
              disabled={approved}
              label="查看参考内容"
              onClick={() => openContextDrawer("references")}
            >
              <BookOpen aria-hidden="true" />
            </IconButton>
            <IconButton
              disabled={approved}
              label="编辑内容要求"
              onClick={() => openContextDrawer("prompt")}
            >
              <Settings2 aria-hidden="true" />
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
            <span
              aria-live="polite"
              className="sr-only text-xs text-[var(--sh-success)] sm:not-sr-only sm:ml-auto sm:shrink-0"
              role="status"
            >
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
            className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-1.5 md:p-2 lg:[container-type:size]"
            data-testid="ppt-canvas-stage"
          >
            <div
              className="aspect-video w-full lg:w-[min(100%,177.7778cqh)]"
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
                <div className="relative aspect-video">
                  <PercentSlidePreview variant={1} />
                  {pageRevision > 0 ? (
                    <p
                      className="absolute bottom-[8%] left-[49%] max-w-[40%] rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-elevated)]/94 px-[2.5%] py-[1.5%] text-[clamp(0.55rem,1.2vw,0.9rem)] font-semibold text-[var(--sh-artifact-ink)] shadow-[var(--sh-shadow-card)]"
                      data-testid="ppt-regenerated-note"
                    >
                      {pageRevision % 2 === 0
                        ? "再比较：50 格和 37 格有什么不同？"
                        : "先观察：涂色部分占整体多少？"}
                    </p>
                  ) : null}
                </div>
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
    </WorkbenchPageFrame>
  );
}
