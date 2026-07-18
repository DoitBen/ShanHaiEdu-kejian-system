import { beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_THEME, getThemeMode, setThemeMode, THEME_STORAGE_KEY } from "@/shared/theme/theme";

describe("全局主题控制", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = DEFAULT_THEME;
  });

  it("默认使用护眼模式", () => {
    document.documentElement.dataset.theme = "unknown";
    expect(getThemeMode()).toBe("eye-care");
  });

  it.each(["eye-care", "day", "night"] as const)("切换并持久化 %s", (mode) => {
    setThemeMode(mode);
    expect(document.documentElement.dataset.theme).toBe(mode);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(mode);
    expect(document.documentElement.style.colorScheme).toBe(mode === "night" ? "dark" : "light");
  });
});
