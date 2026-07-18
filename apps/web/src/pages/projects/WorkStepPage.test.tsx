import { fireEvent, render, screen } from "@testing-library/react";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { WorkStepPage } from "@/pages/projects/WorkStepPage";
import { resetMockRuntime, updateMockNodeState } from "@/shared/api/mocks/runtime";

describe("WorkStepPage route isolation", () => {
  beforeEach(() => resetMockRuntime());

  it("切换课时后重新挂载步骤，避免沿用上一课时的未保存状态", () => {
    render(
      <TooltipProvider>
        <MemoryRouter initialEntries={["/projects/project-a/lessons/lesson-a/work/lesson-plan"]}>
          <Link to="/projects/project-b/lessons/lesson-b/work/lesson-plan">切换到课时 B</Link>
          <Routes>
            <Route
              element={<WorkStepPage />}
              path="/projects/:projectId/lessons/:lessonId/work/:stepKey"
            />
          </Routes>
        </MemoryRouter>
      </TooltipProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "编辑" }));
    fireEvent.change(screen.getByRole("textbox", { name: "教案正文" }), {
      target: { value: "课时 A 的未保存内容" },
    });
    fireEvent.click(screen.getByRole("link", { name: "切换到课时 B" }));

    expect(screen.queryByRole("textbox", { name: "教案正文" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "编辑" }));
    expect(screen.getByRole("textbox", { name: "教案正文" })).not.toHaveValue(
      "课时 A 的未保存内容",
    );
  });

  it("前置步骤未确认时只显示解锁入口", () => {
    updateMockNodeState("project-a", "lesson-a", "lesson-plan", {
      status: "review_required",
      title: "编写并确认教案",
    });

    render(
      <TooltipProvider>
        <MemoryRouter initialEntries={["/projects/project-a/lessons/lesson-a/work/ppt-outline"]}>
          <Routes>
            <Route
              element={<WorkStepPage />}
              path="/projects/:projectId/lessons/:lessonId/work/:stepKey"
            />
          </Routes>
        </MemoryRouter>
      </TooltipProvider>,
    );

    expect(screen.getByRole("heading", { name: "先确认教案" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "去确认教案" })).toHaveAttribute(
      "href",
      "/app/projects/project-a/lessons/lesson-a/work/lesson-plan",
    );
    expect(screen.queryByRole("button", { name: "确认页面安排" })).not.toBeInTheDocument();
  });
});
