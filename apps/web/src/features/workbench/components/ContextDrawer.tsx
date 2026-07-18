import * as Dialog from "@radix-ui/react-dialog";
import { BookOpen, CheckCircle2, History, Settings2, X } from "lucide-react";
import { useParams } from "react-router-dom";
import { useWorkbenchUi } from "@/features/workbench/model/workbenchUi";
import { saveMockDraft, useMockRuntime } from "@/shared/api/mocks/runtime";
import { IconButton } from "@/shared/ui/IconButton";

const tabContent = {
  references: {
    title: "参考内容",
    icon: BookOpen,
    body: "当前作品引用教材第 82—84 页和已批准课时范围。点击具体字段可查看对应页码证据。",
  },
  prompt: {
    title: "完整生成指令",
    icon: Settings2,
    body: "业务生成要求可修改；儿童安全、输出结构和知识边界由平台锁定，不会随教师修改被覆盖。",
  },
  checks: {
    title: "检查结果",
    icon: CheckCircle2,
    body: "知识范围、数学表达、必填结构和提前讲授检查已通过。仍有 2 条表达建议需要你判断。",
  },
  history: {
    title: "历史记录",
    icon: History,
    body: "当前为第 3 版草稿。上一版保留在版本记录中，批准新版本后仅标记实际受影响内容。",
  },
};

export function ContextDrawer() {
  const { lessonId = "", projectId = "" } = useParams();
  const runtime = useMockRuntime();
  const { closeContextDrawer, contextDrawerOpen, contextTab } = useWorkbenchUi();
  const current = tabContent[contextTab];
  const Icon = current.icon;
  const promptKey = `project:${projectId}:lesson:${lessonId}:prompt-requirements`;
  const savedPrompt = runtime.drafts[promptKey]?.value;
  const prompt =
    typeof savedPrompt === "string"
      ? savedPrompt
      : "请围绕百分数的意义设计一份适合六年级学生的课堂内容。优先使用真实生活中的百分数信息，引导学生从整体与部分的关系理解百分数，不提前给出完整结论。";

  return (
    <Dialog.Root onOpenChange={(open) => !open && closeContextDrawer()} open={contextDrawerOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-[var(--sh-overlay-scrim)] backdrop-blur-[1px]" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-[min(100%,var(--sh-advanced-drawer-width))] overflow-y-auto border-l border-[var(--sh-line-subtle)] bg-[var(--sh-surface-elevated)] p-6 shadow-[var(--sh-shadow-floating)]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <Dialog.Title className="text-lg font-semibold text-[var(--sh-ink-strong)]">
                {current.title}
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <IconButton label="关闭面板">
                <X aria-hidden="true" />
              </IconButton>
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-5 text-sm leading-7 text-[var(--sh-ink-muted)]">
            {current.body}
          </Dialog.Description>

          {contextTab === "prompt" ? (
            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">
                  可编辑业务要求
                </span>
                <textarea
                  className="mt-2 min-h-48 w-full resize-y rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] p-3 text-sm outline-none focus:border-[var(--sh-brand-500)]"
                  onChange={(event) =>
                    saveMockDraft(promptKey, event.target.value, {
                      lessonId,
                      nodeKey: "prompt-requirements",
                      projectId,
                    })
                  }
                  value={prompt}
                />
              </label>
              <div>
                <p className="text-sm font-semibold text-[var(--sh-ink-strong)]">平台锁定约束</p>
                <ul className="mt-2 space-y-2 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-4 text-sm text-[var(--sh-ink-muted)]">
                  <li>不得超出已批准课时范围</li>
                  <li>数学表达必须通过结构校验</li>
                  <li>不得展示账号、密钥或其他隐私信息</li>
                </ul>
              </div>
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
