import type { MockRuntimeState, MockRuntimeStore } from "@/shared/api/mocks/runtime";
import { mockRuntime, updateMockNodeState } from "@/shared/api/mocks/runtime";

const dependentNodes = [
  ["master-script", "编写母版剧本"],
  ["rough-storyboard", "安排故事镜头"],
  ["video-style", "确定画面风格"],
  ["video-assets", "制作镜头图片"],
  ["fine-storyboard", "制作视频片段"],
  ["final-video", "合成完整视频"],
] as const;

export function markIntroDependentsStale(
  runtime: MockRuntimeState,
  projectId: string,
  lessonId: string,
  store: MockRuntimeStore = mockRuntime,
) {
  for (const [nodeKey, title] of dependentNodes) {
    const stateKey = `${projectId}:${lessonId}:${nodeKey}`;
    const draftKey = `project:${projectId}:lesson:${lessonId}:${nodeKey}`;
    const existing = runtime.nodeStates[stateKey];
    if (!existing && !runtime.drafts[draftKey]) continue;
    updateMockNodeState(
      projectId,
      lessonId,
      nodeKey,
      {
        stale_reason: { summary: "课堂导入已改用新方案" },
        status: "stale",
        title: existing?.title ?? title,
      },
      store,
    );
  }
}
