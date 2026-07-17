import { Check, MessageSquareText, Play, Plus, Volume2 } from "lucide-react";
import { useState } from "react";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const scenes = [
  {
    title: "场次 1 · 标签上的谜题",
    duration: "0:00—0:18",
    action: "三瓶同样大小的果汁依次被放到桌面，镜头靠近瓶身上不同的数字标签。",
    narration: "运动会结束后，三个小组带来了看起来一样多的果汁。",
    dialogue: "哪一瓶的果汁含量更高？",
    sound: "轻快木琴；瓶子落桌的清脆声。",
  },
  {
    title: "场次 2 · 只看数字够吗",
    duration: "0:18—0:38",
    action: "人物举起写着 35、40、42 的三张标签，来回比较后露出疑惑。",
    narration: "标签上的数字不同，可只看数字真的能公平比较吗？",
    dialogue: "我们还缺少什么信息？",
    sound: "音乐短暂停顿；纸张翻动声。",
  },
  {
    title: "场次 3 · 把问题带回课堂",
    duration: "0:38—0:55",
    action: "三张完整标签并排，果汁含量与整瓶容量的关系被框出，但不出现结论。",
    narration: "如果每瓶的总容量不同，怎样说清果汁占整瓶的多少？",
    dialogue: "",
    sound: "音乐收束，保留两秒安静思考。",
  },
];

export function MasterScriptStep() {
  const [approved, setApproved] = useState(false);
  const { openContextDrawer } = useWorkbenchUi();
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 md:px-8">
      <FocusPageHeader
        action={
          <Button disabled={approved} onClick={() => setApproved(true)} size="lg">
            <Check aria-hidden="true" />
            {approved ? "母版剧本已确认" : "确认母版剧本"}
          </Button>
        }
        description="同页修改故事、画面、旁白和交接时刻。确认后才会安排故事镜头。"
        eyebrow="当前要做：确认完整视频故事"
        status={<StatusBadge status={approved ? "approved" : "review_required"} />}
        title="果汁标签侦探"
      />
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
      <article className="mt-5 rounded-[var(--sh-radius-md)] bg-white px-5 py-7 shadow-[var(--sh-shadow-card)] md:px-10">
        <div className="border-b border-[var(--sh-line-subtle)] pb-6 text-center">
          <p className="text-sm text-[var(--sh-ink-muted)]">目标时长 55 秒 · 3 个场次</p>
          <h2
            contentEditable
            suppressContentEditableWarning
            className="mt-2 text-2xl font-bold text-[var(--sh-ink-strong)] outline-none focus:bg-[var(--sh-brand-50)]"
          >
            果汁标签侦探
          </h2>
          <p
            contentEditable
            suppressContentEditableWarning
            className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[var(--sh-ink-muted)] outline-none focus:bg-[var(--sh-brand-50)]"
          >
            用一个必须公平比较的真实选择，让学生意识到只看部分数量不够，需要描述部分与整体的关系。
          </p>
        </div>
        <div className="space-y-8 py-7">
          {scenes.map((scene, index) => (
            <section className="relative pl-10" key={scene.title}>
              <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-full bg-[var(--sh-brand-500)] text-xs font-bold text-white">
                {index + 1}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3
                  contentEditable
                  suppressContentEditableWarning
                  className="font-semibold text-[var(--sh-ink-strong)] outline-none focus:bg-[var(--sh-brand-50)]"
                >
                  {scene.title}
                </h3>
                <span className="text-xs text-[var(--sh-ink-faint)]">{scene.duration}</span>
              </div>
              <div className="mt-4 space-y-3">
                <label className="grid gap-2 md:grid-cols-[88px_1fr]">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--sh-ink-muted)]">
                    <Play aria-hidden="true" className="size-4" />
                    画面动作
                  </span>
                  <textarea
                    className="min-h-20 resize-y rounded-[var(--sh-radius-sm)] border border-transparent bg-[var(--sh-surface-soft)] p-3 text-sm leading-6 outline-none focus:border-[var(--sh-brand-500)] focus:bg-white"
                    defaultValue={scene.action}
                  />
                </label>
                <label className="grid gap-2 md:grid-cols-[88px_1fr]">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--sh-ink-muted)]">
                    <Volume2 aria-hidden="true" className="size-4" />
                    旁白
                  </span>
                  <textarea
                    className="min-h-16 resize-y rounded-[var(--sh-radius-sm)] border border-transparent bg-[var(--sh-surface-soft)] p-3 text-sm leading-6 outline-none focus:border-[var(--sh-brand-500)] focus:bg-white"
                    defaultValue={scene.narration}
                  />
                </label>
                {scene.dialogue ? (
                  <label className="grid gap-2 md:grid-cols-[88px_1fr]">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--sh-ink-muted)]">
                      <MessageSquareText aria-hidden="true" className="size-4" />
                      对白
                    </span>
                    <input
                      className="min-h-11 rounded-[var(--sh-radius-sm)] border border-transparent bg-[var(--sh-surface-soft)] px-3 text-sm outline-none focus:border-[var(--sh-brand-500)] focus:bg-white"
                      defaultValue={scene.dialogue}
                    />
                  </label>
                ) : null}
                <p className="pl-0 text-xs text-[var(--sh-ink-faint)] md:pl-[96px]">
                  声音意图：{scene.sound}
                </p>
              </div>
            </section>
          ))}
        </div>
        <button
          className="inline-flex min-h-10 items-center gap-2 rounded-[var(--sh-radius-sm)] px-3 text-sm font-semibold text-[var(--sh-brand-600)] hover:bg-[var(--sh-brand-50)]"
          type="button"
        >
          <Plus aria-hidden="true" className="size-4" />
          增加场次
        </button>
      </article>
    </div>
  );
}
