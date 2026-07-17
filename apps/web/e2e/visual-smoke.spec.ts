import { expect, test, type Page, type TestInfo } from "@playwright/test";
import axe from "axe-core";
import { loginAsAdmin, loginAsTeacher } from "./support/auth";

const projectId = "01960000-0000-7000-8000-000000000001";
const lessonId = "01960000-0000-7000-8000-000000000101";
const runtimeErrors = new WeakMap<Page, string[]>();
const internalCopy =
  /\b(?:mock|debug|test|todo)\b|AI生成|生成器|验收|信息饱满版|(?:A|B|C)版|工具名|mockServiceWorker|setupWorker/i;

test.beforeEach(({ page }) => {
  const errors: string[] = [];
  runtimeErrors.set(page, errors);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
      errors.push(message.text());
    }
  });
  page.on("response", (response) => {
    if (response.status() >= 400 && !response.url().endsWith("/favicon.ico")) {
      errors.push(`${String(response.status())} ${response.url()}`);
    }
  });
});

async function waitForStablePage(page: Page, heading: string, readyText: string) {
  await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
  await expect(page.getByText(readyText, { exact: false }).first()).toBeVisible();
  await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
  });
}

async function auditScrollableContent(page: Page) {
  const audit = await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("*"));
    const visible = (element: HTMLElement) =>
      element.clientWidth > 0 &&
      element.clientHeight > 0 &&
      getComputedStyle(element).display !== "none";
    const unexpectedHorizontal = elements
      .filter(visible)
      .filter((element) => {
        const className = typeof element.className === "string" ? element.className : "";
        return /(?:^|\s)overflow-(?:y-)?auto(?:\s|$)/.test(className);
      })
      .filter((element) => element.scrollWidth > element.clientWidth + 1)
      .filter((element) => {
        const style = getComputedStyle(element);
        const className = typeof element.className === "string" ? element.className : "";
        const intentionallyScrollable = /(?:^|\s)overflow-(?:x-)?auto(?:\s|$)/.test(className);
        return !intentionallyScrollable && !["hidden", "clip", "scroll"].includes(style.overflowX);
      })
      .map((element) => ({
        className: typeof element.className === "string" ? element.className : "",
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        tag: element.tagName.toLowerCase(),
      }));

    const unreachableVertical = elements
      .filter(visible)
      .filter((element) => {
        const className = typeof element.className === "string" ? element.className : "";
        return /(?:^|\s)overflow-(?:y-)?auto(?:\s|$)/.test(className);
      })
      .filter((element) => element.scrollHeight > element.clientHeight + 1)
      .flatMap((element) => {
        const initialTop = element.scrollTop;
        element.scrollTop = element.scrollHeight;
        const reachedBottom = element.scrollTop + element.clientHeight >= element.scrollHeight - 1;
        element.scrollTop = initialTop;
        return reachedBottom
          ? []
          : [
              {
                className: typeof element.className === "string" ? element.className : "",
                clientHeight: element.clientHeight,
                scrollHeight: element.scrollHeight,
                tag: element.tagName.toLowerCase(),
              },
            ];
      });

    return { unexpectedHorizontal, unreachableVertical };
  });

  expect(audit.unexpectedHorizontal).toEqual([]);
  expect(audit.unreachableVertical).toEqual([]);
}

async function auditAccessibility(page: Page) {
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const results = await (window as typeof window & { axe: typeof axe }).axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
    });
    return results.violations.map((violation) => ({
      help: violation.help,
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => node.html),
    }));
  });

  expect(violations, `axe WCAG 2A/AA violations:\n${JSON.stringify(violations, null, 2)}`).toEqual(
    [],
  );
}

async function captureVisiblePage(
  page: Page,
  testInfo: TestInfo,
  name: string,
  heading: string,
  readyText: string,
) {
  await waitForStablePage(page, heading, readyText);
  await expect(page.locator("body")).not.toContainText(internalCopy);
  const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
  const contentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(contentWidth).toBeLessThanOrEqual(viewportWidth + 1);
  await auditScrollableContent(page);
  await auditAccessibility(page);
  expect(runtimeErrors.get(page) ?? []).toEqual([]);
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: testInfo.outputPath(`${name}.png`),
  });
}

test("1440 首页无横向溢出且用户文案纯净", async ({ page }, testInfo) => {
  await page.setViewportSize({ height: 1000, width: 1440 });
  await loginAsTeacher(page);
  await page.goto("/app");
  await captureVisiblePage(page, testInfo, "home-1440", "今天想创作什么？", "继续创作");
});

test("1280 项目总览无横向溢出且用户文案纯净", async ({ page }, testInfo) => {
  await page.setViewportSize({ height: 900, width: 1280 });
  await loginAsTeacher(page);
  await page.goto(`/app/projects/${projectId}`);
  await captureVisiblePage(page, testInfo, "project-1280", "认识百分数", "项目任务");
});

test("1024 教材与课时无横向溢出且用户文案纯净", async ({ page }, testInfo) => {
  await page.setViewportSize({ height: 900, width: 1024 });
  await loginAsTeacher(page);
  await page.goto(`/app/projects/${projectId}/materials`);
  await captureVisiblePage(page, testInfo, "materials-1024", "教材与课时", "安排课时");
});

test("390 课时工作台无横向溢出且用户文案纯净", async ({ page }, testInfo) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await loginAsTeacher(page);
  await page.goto(`/app/projects/${projectId}/lessons/${lessonId}/work/lesson-plan`);
  await captureVisiblePage(page, testInfo, "lesson-plan-390", "百分数的意义", "教学内容");
  const workbenchScroller = page.locator("section.min-w-0.flex-1.overflow-y-auto").first();
  await workbenchScroller.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  });
  await expect(page.locator("body")).not.toContainText(internalCopy);
  await auditScrollableContent(page);
  await auditAccessibility(page);
  expect(runtimeErrors.get(page) ?? []).toEqual([]);
  await page.screenshot({
    animations: "disabled",
    path: testInfo.outputPath("lesson-plan-390-bottom.png"),
  });
});

test("390 封面与视频候选保持紧凑且可横向选择", async ({ page }) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await loginAsTeacher(page);
  await page.goto(`/app/projects/${projectId}/lessons/${lessonId}/work/ppt-cover`);
  const coverCandidate = page.getByRole("button", { name: "选择百格光窗" });
  await expect(coverCandidate).toBeVisible();
  expect(
    (await coverCandidate.boundingBox())?.width ?? Number.POSITIVE_INFINITY,
  ).toBeLessThanOrEqual(160);

  await page.goto(`/app/projects/${projectId}/lessons/${lessonId}/work/video-style`);
  const styleCandidate = page.getByRole("button", { name: "选择纸艺微缩课堂" });
  await expect(styleCandidate).toBeVisible();
  expect(
    (await styleCandidate.boundingBox())?.width ?? Number.POSITIVE_INFINITY,
  ).toBeLessThanOrEqual(160);
  await auditScrollableContent(page);
  await auditAccessibility(page);
});

test("1024 通用创作中心无横向溢出且用户文案纯净", async ({ page }, testInfo) => {
  await page.setViewportSize({ height: 900, width: 1024 });
  await loginAsTeacher(page);
  await page.goto("/app/creation/images");
  await captureVisiblePage(page, testInfo, "creation-images-1024", "图片创作台", "画一张教学图片");
});

test("1024 管理端无横向溢出且用户文案纯净", async ({ page }, testInfo) => {
  await page.setViewportSize({ height: 900, width: 1024 });
  await loginAsAdmin(page);
  await captureVisiblePage(page, testInfo, "admin-content-1024", "内容中心", "小学数学默认教案");
});
