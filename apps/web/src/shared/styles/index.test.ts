import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("全局样式可访问性", () => {
  it("不覆盖链接自身的颜色令牌", () => {
    const stylesheet = readFileSync(resolve(__dirname, "index.css"), "utf8");
    expect(stylesheet).not.toMatch(/a\s*\{[^}]*color:\s*inherit/s);
  });
});
