import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const appRoot = existsSync(join(process.cwd(), "src/shared/styles/tokens.css"))
  ? process.cwd()
  : join(process.cwd(), "apps/web");
const tokens = readFileSync(join(appRoot, "src/shared/styles/tokens.css"), "utf8");

function contrastRatio(foreground: string, background: string) {
  const luminance = (hex: string) => {
    const channels = hex
      .slice(1)
      .match(/.{2}/g)
      ?.map((channel) => Number.parseInt(channel, 16) / 255);
    if (!channels) throw new Error(`无效颜色：${hex}`);
    const [red, green, blue] = channels.map((channel) =>
      channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
    );
    if (red === undefined || green === undefined || blue === undefined) {
      throw new Error(`颜色必须包含 RGB 三个通道：${hex}`);
    }
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + 0.05) / (dark + 0.05);
}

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

  it.each(["#fff9f2", "#f5ede0", "#faf3e9"])("占位文字在 %s 上满足 AA", (surface) => {
    expect(contrastRatio("#6f6258", surface)).toBeGreaterThanOrEqual(4.5);
  });
});
