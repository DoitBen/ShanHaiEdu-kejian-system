import { expect, test, type Page, type TestInfo } from "@playwright/test";
import axe from "axe-core";
import { loginAsAdmin, loginAsTeacher } from "./support/auth";
import { unlockWorkbenchStep } from "./support/runtime";

const projectId = "01960000-0000-7000-8000-000000000001";
const lessonId = "01960000-0000-7000-8000-000000000101";

const themes = [
  { background: "rgb(243, 247, 238)", label: "护眼", mode: "eye-care" },
  { background: "rgb(255, 255, 255)", label: "白天", mode: "day" },
  { background: "rgb(39, 43, 41)", label: "黑夜", mode: "night" },
] as const;

async function chooseTheme(page: Page, label: string, mode: string) {
  await page.getByRole("button", { name: /^切换主题，当前/ }).click();
  await page.getByRole("menuitem", { name: `${label}模式` }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", mode);
  await expect(page.getByRole("button", { name: `切换主题，当前${label}模式` })).toBeVisible();
}

async function expectNoAccessibilityViolations(page: Page) {
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const results = await (window as typeof window & { axe: typeof axe }).axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
    });
    return results.violations.map(({ help, id, impact }) => ({ help, id, impact }));
  });
  expect(violations).toEqual([]);
}

test("教师端三种主题全局切换并持久化", async ({ page }, testInfo: TestInfo) => {
  await page.setViewportSize({ height: 900, width: 1440 });
  await loginAsTeacher(page);

  for (const theme of themes) {
    await chooseTheme(page, theme.label, theme.mode);
    await expect(page.locator("body")).toHaveCSS("background-color", theme.background);
    await expectNoAccessibilityViolations(page);
    await page.screenshot({
      animations: "disabled",
      fullPage: true,
      path: testInfo.outputPath(`teacher-${theme.mode}-1440.png`),
    });
  }

  await page.getByRole("button", { name: "切换主题，当前黑夜模式" }).click();
  await expect(page.locator('[role="menu"]')).toBeVisible();
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: testInfo.outputPath("teacher-theme-menu-night-1440.png"),
  });
  await page.keyboard.press("Escape");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
  await expect(page.getByRole("button", { name: "切换主题，当前黑夜模式" })).toBeVisible();

  await unlockWorkbenchStep(page, projectId, lessonId, "ppt-pages");
  await page.goto(`/app/projects/${projectId}/lessons/${lessonId}/work/ppt-pages`);
  await page.getByRole("button", { name: /^2\. 生活中的百分数$/ }).click();
  await expect(page.getByLabel("第 2 页正文").locator("..")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
  await expect(page.getByLabel("第 2 页正文")).toHaveCSS("color", "rgb(92, 82, 72)");
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: testInfo.outputPath("ppt-artifact-night-1440.png"),
  });
});

test("登录页与移动管理端共享同一主题控制", async ({ page }, testInfo: TestInfo) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto("/login");
  await chooseTheme(page, "黑夜", "night");
  await expectNoAccessibilityViolations(page);
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: testInfo.outputPath("login-night-390.png"),
  });

  await loginAsAdmin(page);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
  await expect(page.getByRole("button", { name: "切换主题，当前黑夜模式" })).toBeVisible();
  await expectNoAccessibilityViolations(page);
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: testInfo.outputPath("admin-night-390.png"),
  });
});
