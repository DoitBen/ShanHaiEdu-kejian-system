import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { useRef, useState } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { SaveToProjectDialog } from "@/features/save-to-project/SaveToProjectDialog";
import { resetMockRuntime } from "@/shared/api/mocks/runtime";

function Harness() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button onClick={() => setOpen(true)} ref={triggerRef} type="button">
        保存到项目
      </button>
      <SaveToProjectDialog
        onOpenChange={setOpen}
        onSaved={() => undefined}
        open={open}
        result={{ id: "result-1", title: "测试作品", type: "image" }}
        returnFocusRef={triggerRef}
      />
    </>
  );
}

describe("SaveToProjectDialog focus", () => {
  beforeEach(() => resetMockRuntime());

  it("关闭后把焦点还给打开按钮", async () => {
    const user = userEvent.setup();
    render(
      <TooltipProvider>
        <Harness />
      </TooltipProvider>,
    );
    const trigger = screen.getByRole("button", { name: "保存到项目" });
    await user.click(trigger);
    expect(screen.getByRole("dialog", { name: "保存到项目" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "关闭" }));

    expect(screen.queryByRole("dialog", { name: "保存到项目" })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
