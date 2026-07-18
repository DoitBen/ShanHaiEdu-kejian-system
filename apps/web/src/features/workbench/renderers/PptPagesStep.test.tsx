import { act, fireEvent, render, screen } from "@testing-library/react";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PptPagesStep } from "@/features/workbench/renderers/PptPagesStep";
import { getMockDraft, resetMockRuntime } from "@/shared/api/mocks/runtime";

type PptPagesDraft = { regeneratedPages?: number[] };
const draftKey = "project:project-a:lesson:lesson-a:ppt-pages";

function renderStep() {
  return render(
    <TooltipProvider>
      <MemoryRouter initialEntries={["/projects/project-a/lessons/lesson-a/work/ppt-pages"]}>
        <Routes>
          <Route
            element={<PptPagesStep />}
            path="/projects/:projectId/lessons/:lessonId/work/ppt-pages"
          />
        </Routes>
      </MemoryRouter>
    </TooltipProvider>,
  );
}

describe("PptPagesStep delayed regeneration", () => {
  beforeEach(() => {
    resetMockRuntime();
    vi.useFakeTimers();
  });

  afterEach(() => vi.useRealTimers());

  it("连续重做不同页面时合并每个 timeout 的结果", async () => {
    renderStep();
    fireEvent.click(screen.getByRole("button", { name: "重新生成本页" }));
    fireEvent.click(screen.getByRole("button", { name: /4\. 百分数表示什么/ }));
    fireEvent.click(screen.getByRole("button", { name: "重新生成本页" }));

    await act(() => vi.advanceTimersByTimeAsync(500));

    expect(getMockDraft<PptPagesDraft>(draftKey)?.value.regeneratedPages).toEqual([2, 3]);
  });

  it("卸载时取消尚未执行的重做任务", async () => {
    const { unmount } = renderStep();
    fireEvent.click(screen.getByRole("button", { name: "重新生成本页" }));
    unmount();

    await act(() => vi.advanceTimersByTimeAsync(500));

    expect(getMockDraft<PptPagesDraft>(draftKey)).toBeUndefined();
  });
});
