import { Check, Download, RefreshCw, WandSparkles } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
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
    background: "bg-[var(--sh-art-navy)]",
    accent: "bg-[var(--sh-art-gold-soft)]",
    panel: "bg-[var(--sh-art-sea)]",
  },
  {
    id: 2,
    label: "果汁标签",
    background: "bg-[var(--sh-art-paper-warm)]",
    accent: "bg-[var(--sh-art-coral)]",
    panel: "bg-[var(--sh-art-green)]",
  },
  {
    id: 3,
    label: "数字航海图",
    background: "bg-[var(--sh-art-navy-muted)]",
    accent: "bg-[var(--sh-art-gold)]",
    panel: "bg-[var(--sh-art-sea)]",
  },
];

function CoverVisual({
  candidate,
  small = false,
}: {
  candidate: (typeof candidates)[number];
  small?: boolean;
}) {
  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-[var(--sh-radius-sm)] ${candidate.background}`}
    >
      <div
        className={`absolute -bottom-[20%] -right-[8%] size-[62%] rotate-12 rounded-[22%] ${candidate.panel}`}
      />
      <div
        className={`absolute right-[12%] top-[16%] size-[18%] rounded-full ${candidate.accent}`}
      />
      <div className="absolute left-[8%] top-[17%] max-w-[55%] text-white">
        <p className={`${small ? "text-[8px]" : "text-xs"} font-medium opacity-75`}>六年级数学</p>
        <p
          className={`${small ? "mt-1 text-sm" : "mt-3 text-3xl md:text-4xl"} font-bold leading-tight`}
        >
          认识
          <br />
          百分数
        </p>
        {!small ? <p className="mt-3 text-xs opacity-80">从生活中的数据，看见整体与部分</p> : null}
      </div>
      <div className="absolute bottom-[12%] right-[18%] grid grid-cols-5 gap-0.5">
        {Array.from({ length: 25 }, (_, index) => (
          <span
            className={`size-1.5 ${index < 9 ? candidate.accent : "bg-white/35"}`}
            key={index}
          />
        ))}
      </div>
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
    requiredItem(candidates, 0, "默认封面候选");
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button
            disabled={approved}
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
            size="lg"
          >
            <Check aria-hidden="true" />
            {approved ? "封面已采用" : "采用这张封面并继续"}
          </Button>
        }
        description="选择后，正文会继承这张封面的视觉语言，背景仍保持纯白。"
        eyebrow="当前要做：选择一张 PPT 封面"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="认识百分数 · 封面"
      />
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_240px]">
        <section className="rounded-[var(--sh-radius-md)] bg-[var(--sh-surface-stage)] p-4 md:p-8">
          <div className="mx-auto max-w-4xl shadow-[var(--sh-shadow-floating)]">
            <CoverVisual candidate={selected} />
          </div>
        </section>
        <aside className="space-y-3">
          <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">3 张候选</p>
          {candidates.map((candidate) => (
            <button
              aria-label={`选择${candidate.label}`}
              aria-pressed={selectedId === candidate.id}
              className={`w-full rounded-[var(--sh-radius-sm)] border bg-white p-2 text-left ${selectedId === candidate.id ? "border-[var(--sh-brand-500)] shadow-[var(--sh-shadow-card)]" : "border-[var(--sh-line-subtle)]"}`}
              key={candidate.id}
              onClick={() => {
                selectCover(candidate.id);
                setMessage(`已切换到“${candidate.label}”候选`);
              }}
              type="button"
            >
              <CoverVisual candidate={candidate} small />
              <span className="mt-2 block px-1 text-xs font-semibold text-[var(--sh-ink-strong)]">
                {candidate.label}
              </span>
            </button>
          ))}
        </aside>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={() => openContextDrawer("prompt")} variant="secondary">
          <WandSparkles aria-hidden="true" />
          提出修改
        </Button>
        <Button
          onClick={() => {
            const nextId = (selectedId % candidates.length) + 1;
            selectCover(nextId);
            setMessage("已生成并切换到新的封面候选");
          }}
          variant="quiet"
        >
          <RefreshCw aria-hidden="true" />
          重新生成
        </Button>
        <Button
          onClick={() =>
            downloadExampleFile(
              `认识百分数_封面候选${String(selectedId)}.svg`,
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
    </div>
  );
}
