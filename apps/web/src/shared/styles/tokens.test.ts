import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const appRoot = existsSync(join(process.cwd(), "src/shared/styles/tokens.css"))
  ? process.cwd()
  : join(process.cwd(), "apps/web");
const tokens = readFileSync(join(appRoot, "src/shared/styles/tokens.css"), "utf8");

describe("奶茶摩卡视觉令牌", () => {
  it.each([
    ["奶油白背景", "--sh-surface-canvas: #fff9f2"],
    ["浅奶茶边框", "--sh-line-default: #e8dcce"],
    ["摩卡棕主色", "--sh-brand-500: #a68b6e"],
    ["豆沙粉点缀", "--sh-accent-rose: #d4a5a5"],
    ["焦糖橘点缀", "--sh-accent-caramel: #c98a5c"],
    ["薄荷绿成功色", "--sh-success-accent: #a8c5a0"],
  ])("保留%s", (_, declaration) => {
    expect(tokens).toContain(declaration);
  });

  it("锁定手册规定的结构尺寸与动效节奏", () => {
    expect(tokens).toContain("--sh-radius-lg: 16px");
    expect(tokens).toContain("--sh-topbar-height: 60px");
    expect(tokens).toContain("--sh-project-sidebar-width: 240px");
    expect(tokens).toContain("--sh-advanced-drawer-width: 320px");
    expect(tokens).toContain("--sh-duration-generation: 650ms");
  });
});
