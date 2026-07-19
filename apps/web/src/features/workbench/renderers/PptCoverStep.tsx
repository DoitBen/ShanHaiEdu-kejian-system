import { Check, Download, PencilLine, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { WorkbenchPageFrame } from "@/features/workbench/components/WorkbenchPageFrame";
import { saveMockDraft, updateMockNodeState, useMockRuntime } from "@/shared/api/mocks/runtime";
import { downloadExampleFile } from "@/shared/lib/downloadExampleFile";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import { requiredItem } from "@/shared/lib/requiredItem";

const candidates = [
  {
    id: 1,
    label: "百格光窗",
    image: "/assets/creation/slide-percent-cover.svg",
  },
  {
    id: 2,
    label: "果汁标签",
    image: "/assets/creation/slide-percent-grid.svg",
  },
  {
    id: 3,
    label: "数字航海图",
    image: "/assets/creation/video-classroom-question.svg",
  },
];

function CoverVisual({ candidate }: { candidate: (typeof candidates)[number] }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] bg-[var(--sh-artifact-paper)]">
      <img
        alt={`${candidate.label}课件封面`}
        className="size-full object-cover"
        decoding="async"
        src={candidate.image}
      />
    </div>
  );
}

export function PptCoverStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const draftKey = `project:${projectId}:lesson:${lessonId}:ppt-cover`;
  const saved = runtime.drafts[draftKey]?.value as { selectedId?: number } | undefined;
  const selectedId = saved?.selectedId ?? 1;
  const approved = runtime.nodeStates[`${projectId}:${lessonId}:ppt-cover`]?.status === "approved";
  const [message, setMessage] = useState("");
  const { openContextDrawer } = useWorkbenchUi();
  const selectCover = (nextId: number) => {
    saveMockDraft(draftKey, { selectedId: nextId }, { lessonId, nodeKey: "ppt-cover", projectId });
    updateMockNodeState(projectId, lessonId, "ppt-cover", {
      status: "review_required",
      title: "设计封面",
    });
  };
  const selected =
    candidates.find((candidate) => candidate.id === selectedId) ??
    requiredItem(candidates, 0, "默认备选封面");
  return (
    <WorkbenchPageFrame width="workspace">
      <FocusPageHeader
        action={
          approved ? (
            <Button
              onClick={() => {
                updateMockNodeState(projectId, lessonId, "ppt-cover", {
                  status: "review_required",
                  title: "设计封面",
                });
                setMessage("已进入重新选择；确认前仍保留当前封面");
              }}
              size="md"
              variant="secondary"
            >
              <PencilLine aria-hidden="true" />
              重新选择封面
            </Button>
          ) : (
            <Button
              onClick={() => {
                saveMockDraft(
                  draftKey,
                  { selectedId },
                  { lessonId, nodeKey: "ppt-cover", projectId },
                );
                updateMockNodeState(projectId, lessonId, "ppt-cover", {
                  status: "approved",
                  title: "设计封面",
                });
              }}
              size="md"
            >
              <Check aria-hidden="true" />
              采用这张封面
            </Button>
          )
        }
        eyebrow="当前要做：选择一张 PPT 封面"
        hideEyebrow
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="认识百分数 · 封面"
      />
      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
        <section className="flex min-h-0 items-center justify-center rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-3 md:p-4 lg:max-h-[calc(100dvh-310px)]">
          <div
            className="w-full max-w-[min(960px,max(280px,calc((100dvh-342px)*1.7778)))] shadow-[var(--sh-shadow-floating)]"
            data-testid="ppt-cover-preview"
          >
            <CoverVisual candidate={selected} />
          </div>
        </section>
        <aside className="min-w-0">
          <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">3 张备选封面</p>
          <div className="mt-3 flex w-full max-w-full gap-3 overflow-x-auto pb-1 lg:block lg:space-y-3 lg:overflow-visible lg:pb-0">
            {candidates.map((candidate) => (
              <button
                aria-label={`选择${candidate.label}`}
                aria-pressed={selectedId === candidate.id}
                className={`w-40 shrink-0 rounded-[var(--sh-radius-sm)] border bg-[var(--sh-surface-elevated)] p-2 text-left lg:w-full ${selectedId === candidate.id ? "border-[var(--sh-brand-500)] shadow-[var(--sh-shadow-card)]" : "border-[var(--sh-line-subtle)]"}`}
                disabled={approved}
                key={candidate.id}
                onClick={() => {
                  selectCover(candidate.id);
                  setMessage(`已切换到备选封面“${candidate.label}”`);
                }}
                type="button"
              >
                <CoverVisual candidate={candidate} />
                <span className="mt-2 block px-1 text-xs font-semibold text-[var(--sh-ink-strong)]">
                  {candidate.label}
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button disabled={approved} onClick={() => openContextDrawer("prompt")} variant="secondary">
          提出修改
        </Button>
        <Button
          disabled={approved}
          onClick={() => {
            const nextId = (selectedId % candidates.length) + 1;
            selectCover(nextId);
            setMessage("已生成并切换到新的备选封面");
          }}
          variant="quiet"
        >
          <RefreshCw aria-hidden="true" />
          重新生成
        </Button>
        <Button
          onClick={() =>
            downloadExampleFile(
              `认识百分数_备选封面${String(selectedId)}.svg`,
              `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#6B5344"/><circle cx="1030" cy="170" r="90" fill="#C98A5C"/><text x="110" y="280" fill="#FFF9F2" font-size="76" font-family="sans-serif" font-weight="700">认识百分数</text><text x="110" y="370" fill="#E8DCCE" font-size="34" font-family="sans-serif">${selected.label}</text></svg>`,
              "image/svg+xml;charset=utf-8",
            )
          }
          variant="quiet"
        >
          <Download aria-hidden="true" />
          下载预览
        </Button>
      </div>
      {message ? (
        <p className="mt-3 text-sm font-medium text-[var(--sh-success)]" role="status">
          {message}
        </p>
      ) : null}
    </WorkbenchPageFrame>
  );
}
