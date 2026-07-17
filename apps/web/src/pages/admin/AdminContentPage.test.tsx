import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AdminContentPage } from "@/pages/admin/AdminContentPage";
import { resetMockRuntime } from "@/shared/api/mocks/runtime";

describe("AdminContentPage tabs", () => {
  beforeEach(() => resetMockRuntime());

  it("为每个标签提供对应的可访问内容面板", () => {
    render(<AdminContentPage />);

    for (const tabName of ["全部内容", "内容结构", "规则与指令"]) {
      fireEvent.mouseDown(screen.getByRole("tab", { name: tabName }), { button: 0 });
      expect(screen.getByRole("tabpanel", { name: tabName })).toBeInTheDocument();
    }
  });

  it("拒绝缺少规定元数据的 JSON", async () => {
    render(<AdminContentPage />);
    fireEvent.click(screen.getByRole("button", { name: "导入内容包" }));
    fireEvent.change(screen.getByLabelText("选择内容包文件"), {
      target: { files: [new File(["{}"], "invalid.json", { type: "application/json" })] },
    });
    expect(await screen.findByRole("alert")).toHaveTextContent(/schema 必须为/);
    expect(screen.getByRole("button", { name: "继续" })).toBeDisabled();
  });

  it("ZIP 只按明确文件名规则校验且不声称读取内容", async () => {
    render(<AdminContentPage />);
    fireEvent.click(screen.getByRole("button", { name: "导入内容包" }));
    fireEvent.change(screen.getByLabelText("选择内容包文件"), {
      target: {
        files: [new File(["not-a-real-archive"], "shanhai-content-fraction-kit-v2.zip")],
      },
    });
    expect(
      await screen.findByText("ZIP 文件名元数据符合规则；未读取压缩包内容。"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "继续" })).toBeEnabled();
  });
});
