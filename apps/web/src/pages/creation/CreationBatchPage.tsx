import { Check, ChevronLeft, CircleAlert, PackageOpen, RefreshCw } from "lucide-react";
import { useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { CreativeResultVisual } from "@/features/creation-studio/CreativeResultVisual";
import { SaveToProjectDialog } from "@/features/save-to-project/SaveToProjectDialog";
import { createMockTask, saveMockDraft, useMockRuntime } from "@/shared/api/mocks/runtime";
import { Button } from "@/shared/ui/Button";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import { requiredItem } from "@/shared/lib/requiredItem";

const batchItems = [
  { title: "观察标签的学生", detail: "人物设定", status: "approved" as const },
  { title: "自然光木质桌面", detail: "无人物场景", status: "approved" as const },
  { title: "三瓶不同标签的果汁", detail: "道具单体", status: "review_required" as const },
  { title: "三张标签并排", detail: "镜头关键帧", status: "failed" as const },
];

type BatchStatus = (typeof batchItems)[number]["status"];

type SavedBatchState = {
  selected: number;
  selectedCandidate: number;
  statuses: BatchStatus[];
  adopted: boolean;
  saved: boolean;
  modification: string;
  message: string;
  savedTarget?: string;
};

export function CreationBatchPage() {
  const { batchId = "mock-batch" } = useParams();
  const [searchParams] = useSearchParams();
  const runtime = useMockRuntime();
  const sourceProjectFromBatch = batchId.startsWith("video-assets-")
    ? batchId.slice("video-assets-".length)
    : undefined;
  const requestedSourceProjectId = searchParams.get("sourceProjectId") ?? sourceProjectFromBatch;
  const sourceProject = runtime.projects.find((project) => project.id === requestedSourceProjectId);
  const sourceProjectId = sourceProject?.id;
  const sourceLessonId = searchParams.get("lessonId") ?? undefined;
  const stateKey = `creation-batch:${batchId}:state`;
  const stored = runtime.drafts[stateKey]?.value as Partial<SavedBatchState> | undefined;
  const [batchState, setBatchState] = useState<SavedBatchState>(() => ({
    adopted: stored?.adopted === true,
    message: typeof stored?.message === "string" ? stored.message : "",
    modification: typeof stored?.modification === "string" ? stored.modification : "",
    saved: stored?.saved === true,
    savedTarget: typeof stored?.savedTarget === "string" ? stored.savedTarget : undefined,
    selected: typeof stored?.selected === "number" ? stored.selected : 2,
    selectedCandidate: typeof stored?.selectedCandidate === "number" ? stored.selectedCandidate : 0,
    statuses:
      Array.isArray(stored?.statuses) && stored.statuses.length === batchItems.length
        ? stored.statuses
        : batchItems.map((batchItem) => batchItem.status),
  }));
  const batchStateRef = useRef(batchState);
  const [saveOpen, setSaveOpen] = useState(false);
  const [modificationOpen, setModificationOpen] = useState(false);
  const [promptOpen, setPromptOpen] = useState(false);
  const updateBatch = (patch: Partial<SavedBatchState>) => {
    const next = { ...batchStateRef.current, ...patch };
    saveMockDraft(stateKey, next, {
      lessonId: sourceLessonId,
      nodeKey: "video-assets",
      projectId: sourceProjectId,
    });
    batchStateRef.current = next;
    setBatchState(next);
  };
  const {
    adopted,
    message,
    modification,
    saved,
    savedTarget,
    selected,
    selectedCandidate,
    statuses,
  } = batchState;
  const baseItem = batchItems[selected] ?? requiredItem(batchItems, 0, "默认创作任务");
  const item = { ...baseItem, status: statuses[selected] ?? baseItem.status };
  const retrySelected = () => {
    updateBatch({
      adopted: false,
      message: "局部重试已完成，请重新选择候选并确认。",
      saved: false,
      savedTarget: undefined,
      selectedCandidate: 0,
      statuses: statuses.map((status, index) => (index === selected ? "review_required" : status)),
    });
  };
  return (
    <div className="flex min-h-[calc(100vh-var(--sh-topbar-height))] flex-col bg-[var(--sh-surface-canvas)]">
      <header className="flex min-h-16 items-center gap-3 border-b border-[var(--sh-line-subtle)] bg-white px-4">
        <Link
          aria-label="返回创作中心"
          className="inline-grid size-10 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] text-[var(--sh-ink-muted)] hover:bg-[var(--sh-surface-soft)]"
          to="/app/creation"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Link>
        <div>
          <p className="text-xs text-[var(--sh-ink-muted)]">项目送来的待生成内容</p>
          <h1 className="font-semibold text-[var(--sh-ink-strong)]">果汁标签侦探 · 视频图片资产</h1>
        </div>
        <span className="ml-auto hidden text-xs text-[var(--sh-ink-muted)] sm:block">
          来源：{sourceProject?.title ?? "独立创作"} · {sourceLessonId ? "当前课时" : "待保存"}
        </span>
        <Button disabled={!adopted || saved} onClick={() => setSaveOpen(true)}>
          {saved ? "已保存到项目" : "保存到项目"}
        </Button>
      </header>
      <div className="grid min-h-0 flex-1 md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="border-r border-[var(--sh-line-subtle)] bg-white p-3">
          <div className="mb-3 flex items-center gap-2 px-2 py-1">
            <PackageOpen aria-hidden="true" className="size-4 text-[var(--sh-brand-600)]" />
            <span className="text-sm font-semibold">4 项待生成内容</span>
          </div>
          <div className="space-y-2">
            {batchItems.map((batchItem, index) => (
              <button
                aria-pressed={selected === index}
                className={`w-full rounded-[var(--sh-radius-sm)] border p-3 text-left ${selected === index ? "border-[var(--sh-brand-500)] bg-[var(--sh-brand-50)]" : "border-[var(--sh-line-subtle)]"}`}
                key={batchItem.title}
                onClick={() => {
                  updateBatch({
                    adopted: (statuses[index] ?? batchItem.status) === "approved",
                    message: "",
                    saved: false,
                    savedTarget: undefined,
                    selected: index,
                    selectedCandidate: 0,
                  });
                  setModificationOpen(false);
                  setPromptOpen(false);
                }}
                type="button"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">
                    {batchItem.title}
                  </span>
                  <StatusBadge status={statuses[index] ?? batchItem.status} />
                </div>
                <span className="mt-1 block text-xs text-[var(--sh-ink-muted)]">
                  {batchItem.detail}
                </span>
              </button>
            ))}
          </div>
        </aside>
        <main className="min-w-0 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--sh-brand-600)]">{item.detail}</p>
                <h2 className="mt-1 text-2xl font-bold text-[var(--sh-ink-strong)]">
                  {item.title}
                </h2>
              </div>
              <StatusBadge status={item.status} />
            </div>
            {item.status === "failed" ? (
              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-[var(--sh-radius-sm)] bg-[var(--sh-danger-soft)] p-4 text-sm">
                <CircleAlert aria-hidden="true" className="size-5 text-[var(--sh-danger)]" />
                <span className="flex-1 text-[var(--sh-ink-default)]">
                  画面检查未通过：三张标签粘连。只重试这一项，不影响其他图片。
                </span>
                <Button onClick={retrySelected} size="sm" variant="secondary">
                  <RefreshCw aria-hidden="true" />
                  重试这一项
                </Button>
              </div>
            ) : null}
            <div className="mt-5 rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-5 md:p-8">
              <div className="mx-auto max-w-2xl">
                <CreativeResultVisual type="image" variant={selectedCandidate} />
              </div>
            </div>
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {[0, 1, 2].map((candidate) => (
                <button
                  aria-pressed={selectedCandidate === candidate}
                  className={`w-28 shrink-0 rounded-[var(--sh-radius-sm)] border bg-white p-2 ${candidate === selectedCandidate ? "border-[var(--sh-brand-500)]" : "border-[var(--sh-line-subtle)]"}`}
                  key={candidate}
                  onClick={() => {
                    updateBatch({
                      adopted: false,
                      message: `已选择候选 ${String(candidate + 1)}`,
                      saved: false,
                      savedTarget: undefined,
                      selectedCandidate: candidate,
                    });
                  }}
                  type="button"
                >
                  <CreativeResultVisual type="image" variant={candidate} />
                  <span className="mt-1 block text-xs font-semibold">候选 {candidate + 1}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button
                disabled={item.status === "failed" || adopted}
                onClick={() => {
                  updateBatch({
                    adopted: true,
                    message: `已采用候选 ${String(selectedCandidate + 1)}`,
                  });
                }}
                size="lg"
              >
                <Check aria-hidden="true" />
                {adopted ? "已采用这个结果" : "采用这个结果"}
              </Button>
              <Button onClick={() => setModificationOpen((open) => !open)} variant="secondary">
                提出修改
              </Button>
              <Button onClick={() => setPromptOpen((open) => !open)} variant="quiet">
                查看完整生成指令
              </Button>
            </div>
            {modificationOpen ? (
              <section className="mt-5 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-subtle)] bg-white p-4">
                <h3 className="font-semibold text-[var(--sh-ink-strong)]">修改要求</h3>
                <label className="mt-3 block text-sm font-semibold">
                  说明希望调整的画面
                  <textarea
                    className="mt-2 min-h-24 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] p-3 font-normal"
                    onChange={(event) => updateBatch({ modification: event.target.value })}
                    placeholder="例如：拉开三张标签的间距，保留木质桌面背景。"
                    value={modification}
                  />
                </label>
                <Button
                  className="mt-3"
                  disabled={!modification.trim()}
                  onClick={() => {
                    createMockTask({
                      detail: modification.trim(),
                      node_run_id: `${batchId}:${String(selected)}`,
                      progress: 0,
                      project_id: sourceProjectId ?? null,
                      stage: "等待按修改要求重新制作",
                      status: "queued",
                      title: `${item.title} · 修改任务`,
                    });
                    updateBatch({ message: "修改要求已提交，当前结果继续保留。" });
                    setModificationOpen(false);
                  }}
                  size="sm"
                >
                  提交修改
                </Button>
              </section>
            ) : null}
            {promptOpen ? (
              <section
                aria-label="完整生成指令"
                className="mt-5 rounded-[var(--sh-radius-sm)] border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] p-4"
              >
                <h3 className="font-semibold text-[var(--sh-ink-strong)]">完整生成指令</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--sh-ink-muted)]">
                  生成一张小学数学课堂用教学图片：三瓶果汁标签清晰分离、并排放置于自然光木质桌面；构图简洁、比例准确，禁止出现文字、水印和无关道具。
                </p>
              </section>
            ) : null}
            {message ? (
              <p
                aria-live="polite"
                className="mt-5 rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] p-4 text-sm font-semibold text-[var(--sh-brand-700)]"
              >
                {message}
              </p>
            ) : null}
            {saved ? (
              <p className="mt-5 rounded-[var(--sh-radius-sm)] bg-[var(--sh-success-soft)] p-4 text-sm font-semibold text-[var(--sh-success)]">
                已保存到“{savedTarget ?? sourceProject?.title ?? "目标项目"}
                ”，未采用候选不会进入素材与成果。
              </p>
            ) : null}
          </div>
        </main>
      </div>
      <SaveToProjectDialog
        onOpenChange={setSaveOpen}
        onSaved={(savedResult) => {
          const projectTitle = runtime.projects.find(
            (project) => project.id === savedResult.projectId,
          )?.title;
          updateBatch({
            message: "候选已保存，已进入目标项目的素材与成果。",
            saved: true,
            savedTarget: `${projectTitle ?? "目标项目"} · ${savedResult.slotLabel}`,
          });
        }}
        open={saveOpen}
        result={{
          id: `batch-${batchId}-item-${String(selected)}-candidate-${String(selectedCandidate + 1)}`,
          title: `${item.title} · 候选 ${String(selectedCandidate + 1)}`,
          type: "image",
          lessonLabel: sourceLessonId ? "当前课时" : "批次创作",
        }}
        sourceProjectId={sourceProjectId}
      />
    </div>
  );
}
