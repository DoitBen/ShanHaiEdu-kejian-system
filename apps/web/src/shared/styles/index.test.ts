import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("全局样式可访问性", () => {
  it("不覆盖链接自身的颜色令牌", () => {
    const stylesheet = readFileSync(resolve(__dirname, "index.css"), "utf8");
    expect(stylesheet).not.toMatch(/a\s*\{[^}]*color:\s*inherit/s);
  });

  it("触屏设备把紧凑控件提升到 44px", () => {
    const stylesheet = readFileSync(resolve(__dirname, "index.css"), "utf8");
    expect(stylesheet).toMatch(
      /@media \(pointer: coarse\)[\s\S]*\.sh-control-compact[\s\S]*min-height: 2\.75rem/,
    );
  });
});
