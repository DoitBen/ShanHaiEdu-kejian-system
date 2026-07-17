import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";

export function PromptReviewDialog({
  description,
  onOpenChange,
  onSave,
  open,
}: {
  description: string;
  onOpenChange: (open: boolean) => void;
  onSave: (description: string) => void;
  open: boolean;
}) {
  const [draft, setDraft] = useState(description);
  useEffect(() => {
    if (open) setDraft(description);
  }, [description, open]);
  return (
    <Dialog.Root onOpenChange={onOpenChange} open={open}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--sh-surface-inverse)]/30" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-[var(--sh-radius-md)] bg-white p-6 shadow-[var(--sh-shadow-floating)]">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-xl font-bold text-[var(--sh-ink-strong)]">
              完整生成指令
            </Dialog.Title>
            <Dialog.Close asChild>
              <IconButton label="关闭">
                <X aria-hidden="true" />
              </IconButton>
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-1 text-sm text-[var(--sh-ink-muted)]">
            可编辑业务内容；平台安全与输出约束保持只读。
          </Dialog.Description>
          <label className="mt-5 block">
            <span className="text-sm font-semibold">可编辑内容</span>
            <textarea
              className="mt-2 min-h-48 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] p-4 text-sm leading-6"
              onChange={(event) => setDraft(event.target.value)}
              value={draft}
            />
          </label>
          <div className="mt-4 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-4">
            <p className="text-sm font-semibold">只读约束</p>
            <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
              不生成准确文字、数字、Logo 或水印；遵守儿童安全要求；输出必须符合当前画幅与文件合同。
            </p>
          </div>
          <div className="mt-6 flex justify-end">
            <Dialog.Close asChild>
              <Button onClick={() => onSave(draft)}>保存生成指令</Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
