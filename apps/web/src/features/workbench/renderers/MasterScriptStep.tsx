import { Check, PencilLine, Plus } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  MarkdownDocument,
  type DocumentMode,
} from "@/features/workbench/components/MarkdownDocument";
import { NextStepNotice } from "@/features/workbench/components/NextStepNotice";
import {
  parseMasterScript,
  serializeMasterScript,
  type ScriptScene,
} from "@/features/workbench/lib/documentMarkdown";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { saveMockDraft, updateMockNodeState, useMockRuntime } from "@/shared/api/mocks/runtime";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const scenes: ScriptScene[] = [
  {
    title: "标签上的谜题",
    duration: "0:00—0:18",
    action: "三瓶同样大小的果汁依次被放到桌面，镜头靠近瓶身上不同的数字标签。",
    narration: "运动会结束后，三个小组带来了看起来一样多的果汁。",
    dialogue: "哪一瓶的果汁含量更高？",
    sound: "轻快木琴；瓶子落桌的清脆声。",
  },
  {
    title: "只看数字够吗",
    duration: "0:18—0:38",
    action: "人物举起写着 35、40、42 的三张标签，来回比较后露出疑惑。",
    narration: "标签上的数字不同，可只看数字真的能公平比较吗？",
    dialogue: "我们还缺少什么信息？",
    sound: "音乐短暂停顿；纸张翻动声。",
  },
  {
    title: "把问题带回课堂",
    duration: "0:38—0:55",
    action: "三张完整标签并排，果汁含量与整瓶容量的关系被框出，但不出现结论。",
    narration: "如果每瓶的总容量不同，怎样说清果汁占整瓶的多少？",
    dialogue: "",
    sound: "音乐收束，保留两秒安静思考。",
  },
];

const defaultTitle = "果汁标签侦探";
const defaultSummary =
  "用一个必须公平比较的真实选择，让学生意识到只看部分数量不够，需要描述部分与整体的关系。";

export function MasterScriptStep() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const draftKey = `project:${projectId}:lesson:${lessonId}:master-script`;
  const saved = runtime.drafts[draftKey]?.value as
    { markdown?: string; scenes?: ScriptScene[]; summary?: string; title?: string } | undefined;
  const initialItems = saved?.scenes ?? scenes;
  const initialTitle = saved?.title ?? defaultTitle;
  const initialSummary = saved?.summary ?? defaultSummary;
  const [items, setItems] = useState(initialItems);
  const [title, setTitle] = useState(initialTitle);
  const [summary, setSummary] = useState(initialSummary);
  const [markdown, setMarkdown] = useState(
    saved?.markdown ?? serializeMasterScript(initialTitle, initialSummary, initialItems),
  );
  const [mode, setMode] = useState<DocumentMode>("preview");
  const [dirty, setDirty] = useState(false);
  const approved =
    runtime.nodeStates[`${projectId}:${lessonId}:master-script`]?.status === "approved";
  const { openContextDrawer } = useWorkbenchUi();

  const persistScript = () => {
    const parsed = parseMasterScript(markdown, { scenes: items, summary, title });
    setItems(parsed.scenes);
    setTitle(parsed.title);
    setSummary(parsed.summary);
    saveMockDraft(
      draftKey,
      { markdown, scenes: parsed.scenes, summary: parsed.summary, title: parsed.title },
      { lessonId, nodeKey: "master-script", projectId },
    );
    setDirty(false);
  };

  const addScene = () => {
    const nextItems = [
      ...items,
      {
        action: "补充本场次中可被观察到的画面动作。",
        dialogue: "",
        duration: "待安排",
        narration: "补充与画面一致的旁白。",
        sound: "待补充声音意图。",
        title: "新增场次",
      },
    ];
    setItems(nextItems);
    setMarkdown(serializeMasterScript(title, summary, nextItems));
    setDirty(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          approved ? (
            <Button
              onClick={() =>
                updateMockNodeState(projectId, lessonId, "master-script", {
                  status: "review_required",
                  title: "编写母版剧本",
                })
              }
              size="lg"
              variant="secondary"
            >
              <PencilLine aria-hidden="true" />
              重新编辑剧本
            </Button>
          ) : (
            <Button
              onClick={() => {
                persistScript();
                updateMockNodeState(projectId, lessonId, "master-script", {
                  status: "approved",
                  title: "编写母版剧本",
                });
              }}
              size="lg"
            >
              <Check aria-hidden="true" />
              确认母版剧本
            </Button>
          )
        }
        description="先完整阅读故事，再切换到编辑视图修改正文。确认后才会安排故事镜头。"
        eyebrow="当前要做：确认完整视频故事"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title={title}
      />
      {approved ? (
        <NextStepNotice
          detail="完整故事已经确认，可以把故事拆成课堂镜头。"
          label="安排故事镜头"
          to={`/app/projects/${projectId}/lessons/${lessonId}/work/rough-storyboard`}
        />
      ) : null}
      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-[var(--sh-radius-sm)] border border-[var(--sh-warning)]/30 bg-[var(--sh-warning-soft)] p-4 text-sm">
        <strong className="text-[var(--sh-ink-strong)]">课堂交接：</strong>
        <span className="text-[var(--sh-ink-muted)]">
          三张标签并排出现，人物停下选择，等待课堂讨论。
        </span>
        <button
          className="ml-auto font-semibold text-[var(--sh-brand-600)]"
          onClick={() => openContextDrawer("references")}
          type="button"
        >
          查看选定方案
        </button>
      </div>
      <MarkdownDocument
        ariaLabel="母版剧本正文"
        dirty={dirty}
        extraActions={
          approved ? undefined : (
            <Button onClick={addScene} size="sm" variant="quiet">
              <Plus aria-hidden="true" />
              增加场次
            </Button>
          )
        }
        markdown={markdown}
        mode={mode}
        onChange={(nextMarkdown) => {
          const parsed = parseMasterScript(nextMarkdown, { scenes: items, summary, title });
          setMarkdown(nextMarkdown);
          setItems(parsed.scenes);
          setTitle(parsed.title);
          setSummary(parsed.summary);
          setDirty(true);
        }}
        onModeChange={setMode}
        onSave={persistScript}
        readOnly={approved}
        title="完整故事稿"
      />
    </div>
  );
}
