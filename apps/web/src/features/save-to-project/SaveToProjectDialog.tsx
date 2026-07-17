import * as Dialog from "@radix-ui/react-dialog";
import { AlertTriangle, Check, X } from "lucide-react";
import { useState } from "react";
import { projects } from "@/shared/data/mockData";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";

type SaveToProjectDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
  sourceProject?: boolean;
};

export function SaveToProjectDialog({
  onOpenChange,
  onSaved,
  open,
  sourceProject = false,
}: SaveToProjectDialogProps) {
  const [conflict, setConflict] = useState(false);
  const [replaceMode, setReplaceMode] = useState<"replace" | "append">("replace");
  const save = () => {
    if (!conflict && sourceProject) {
      setConflict(true);
      return;
    }
    onSaved();
    onOpenChange(false);
  };
  return (
    <Dialog.Root onOpenChange={onOpenChange} open={open}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--sh-surface-inverse)]/30 backdrop-blur-[1px]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-[var(--sh-radius-md)] bg-white p-6 shadow-[var(--sh-shadow-floating)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-xl font-bold text-[var(--sh-ink-strong)]">
                保存到项目
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-[var(--sh-ink-muted)]">
                保存后作品才会进入项目的素材与成果。
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <IconButton label="关闭">
                <X aria-hidden="true" />
              </IconButton>
            </Dialog.Close>
          </div>
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">目标项目</span>
              <select className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
                {projects.map((project) => (
                  <option key={project.id}>{project.title}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-[var(--sh-ink-strong)]">保存位置</span>
              <select className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
                <option>第 1 课时 · PPT 第 3 页主视觉</option>
                <option>第 1 课时 · 视频镜头 2</option>
                <option>项目通用教学图片</option>
              </select>
            </label>
            {conflict ? (
              <div className="rounded-[var(--sh-radius-sm)] border border-[var(--sh-warning)]/30 bg-[var(--sh-warning-soft)] p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-[var(--sh-ink-strong)]">
                  <AlertTriangle aria-hidden="true" className="size-4 text-[var(--sh-warning)]" />
                  该位置已有当前作品
                </p>
                <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
                  替换会保留原版本，并提示受影响的 PPTX 重新导出。
                </p>
                <div className="mt-3 grid gap-2">
                  <label className="flex cursor-pointer items-center gap-2 rounded-md bg-white p-3 text-sm">
                    <input
                      checked={replaceMode === "replace"}
                      onChange={() => setReplaceMode("replace")}
                      type="radio"
                    />
                    替换当前版本，保留历史
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-md bg-white p-3 text-sm">
                    <input
                      checked={replaceMode === "append"}
                      onChange={() => setReplaceMode("append")}
                      type="radio"
                    />
                    另存为项目通用素材
                  </label>
                </div>
              </div>
            ) : null}
          </div>
          <div className="mt-7 flex justify-end gap-2">
            <Dialog.Close asChild>
              <Button variant="quiet">取消</Button>
            </Dialog.Close>
            <Button onClick={save}>
              <Check aria-hidden="true" />
              {conflict ? "确认保存" : "保存到这个位置"}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
