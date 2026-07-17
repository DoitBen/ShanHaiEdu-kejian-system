import { delay, http, HttpResponse } from "msw";
import { apiConfig } from "@/shared/api/config";
import {
  mockEnvelope as envelope,
  mockIntroOptions as introOptions,
  mockNow as now,
  mockProjects,
} from "@/shared/api/mocks/fixtures";
import { demoLessonId, demoProjectId } from "@/shared/data/mockData";

export const handlers = [
  http.get(`${apiConfig.baseUrl}/health`, () =>
    HttpResponse.json(envelope({ status: "ok" }, "req_mock_health")),
  ),
  http.get(`${apiConfig.baseUrl}/projects`, async () => {
    await delay(80);
    return HttpResponse.json({
      data: { items: mockProjects },
      meta: { next_cursor: null },
      request_id: "req_mock_projects",
    });
  }),
  http.post(`${apiConfig.baseUrl}/projects`, async ({ request }) => {
    const body = (await request.json()) as {
      title: string;
      knowledge_point: string;
      grade?: string | null;
      textbook_edition?: string | null;
      automation_mode?: "manual" | "assisted" | "automatic";
    };
    return HttpResponse.json(
      envelope(
        {
          ...mockProjects[0],
          id: crypto.randomUUID(),
          title: body.title,
          knowledge_point: body.knowledge_point,
          grade: body.grade ?? null,
          textbook_edition: body.textbook_edition ?? null,
          automation_mode: body.automation_mode ?? "assisted",
          status: "draft" as const,
        },
        "req_mock_create_project",
      ),
      { status: 201 },
    );
  }),
  http.get(`${apiConfig.baseUrl}/projects/:projectId`, ({ params }) => {
    const project = mockProjects.find((item) => item.id === params.projectId) ?? mockProjects[0];
    return HttpResponse.json(envelope(project, "req_mock_project"), {
      headers: { ETag: '"project-v3"' },
    });
  }),
  http.patch(`${apiConfig.baseUrl}/projects/:projectId`, async ({ request }) => {
    const body = (await request.json()) as { title?: string; automation_mode?: string };
    return HttpResponse.json(
      envelope({ ...mockProjects[0], ...body, updated_at: now }, "req_mock_update_project"),
    );
  }),
  http.get(`${apiConfig.baseUrl}/projects/:projectId/workflow`, ({ request }) => {
    const scenario = new URL(request.url).searchParams.get("scenario");
    const lessonPlanStatus =
      scenario === "node_running"
        ? "running"
        : scenario === "node_partial"
          ? "partially_completed"
          : scenario === "node_stale"
            ? "stale"
            : "review_required";
    return HttpResponse.json(
      envelope(
        {
          project: mockProjects[0],
          lessons: [{ id: demoLessonId, title: "第 1 课时 · 百分数的意义" }],
          node_runs: [
            {
              id: "01960000-0000-7000-8000-000000000201",
              node_key: "lesson-plan",
              title: "生成教案",
              status: lessonPlanStatus,
              stale_reason: scenario === "node_stale" ? { summary: "课时范围已批准新版本" } : null,
            },
          ],
        },
        "req_mock_workflow",
      ),
    );
  }),
  http.get(`${apiConfig.baseUrl}/lessons/:lessonId/intro-options`, () =>
    HttpResponse.json(
      envelope(
        {
          option_set_id: "01960000-0000-7000-8000-000000000301",
          lesson_unit_id: demoLessonId,
          status: "review_required",
          ideation_context_snapshot_id: "01960000-0000-7000-8000-000000000302",
          anchoring_context_snapshot_id: "01960000-0000-7000-8000-000000000303",
          options: introOptions,
          created_at: now,
        },
        "req_mock_intro_options",
      ),
    ),
  ),
  http.post(`${apiConfig.baseUrl}/lessons/:lessonId/intro-selections`, async ({ request }) => {
    const body = (await request.json()) as {
      intro_option_set_version_id: string;
      option_key: string;
    };
    return HttpResponse.json(
      envelope(
        {
          selection_id: crypto.randomUUID(),
          option_set_version_id: body.intro_option_set_version_id,
          option_key: body.option_key,
          choice_mode: "teacher_selected",
          selected_at: now,
        },
        "req_mock_intro_selection",
      ),
      { status: 201 },
    );
  }),
  http.get(`${apiConfig.baseUrl}/node-runs/:nodeRunId/prompt-preview`, () =>
    HttpResponse.json(
      envelope(
        {
          editable_prompt: "围绕百分数的意义生成当前作品，保留学生发现空间。",
          locked_layers: [{ title: "儿童安全" }, { title: "输出结构" }],
          context_summary: [{ title: "批准课时范围" }, { title: "教材页码证据" }],
          schema: null,
        },
        "req_mock_prompt",
      ),
    ),
  ),
  http.post(`${apiConfig.baseUrl}/node-runs/:nodeRunId/start`, () =>
    HttpResponse.json(
      envelope(
        {
          job_id: crypto.randomUUID(),
          status: "queued",
          events_url: `${apiConfig.baseUrl}/generation-jobs/mock/events/stream`,
        },
        "req_mock_start",
      ),
      { status: 202 },
    ),
  ),
  http.post(`${apiConfig.baseUrl}/node-runs/:nodeRunId/creation-packages`, () =>
    HttpResponse.json(
      envelope(
        {
          package_id: crypto.randomUUID(),
          package_type: "image",
          status: "ready",
          source: {
            project_id: demoProjectId,
            lesson_unit_id: demoLessonId,
            node_run_id: crypto.randomUUID(),
            is_stale: false,
          },
          style_contract: { title: "纸艺微缩课堂" },
          items: [
            {
              item_key: "VIDEO-ASSET-01",
              position: 1,
              title: "三瓶不同标签的果汁",
              prompt: { content: "三瓶果汁道具单体" },
              reference_assets: [],
              output_spec: { aspect_ratio: "1:1" },
              target_slot_key: "video.props.juice_bottles",
              consistency_key: "video-style-01",
            },
          ],
          target_rules: { replace_mode: "reject_if_occupied" },
          created_at: now,
        },
        "req_mock_package",
      ),
      { status: 201 },
    ),
  ),
  http.post(`${apiConfig.baseUrl}/creation-batches`, async ({ request }) => {
    const body = (await request.json()) as { studio_type: string; title: string };
    return HttpResponse.json(
      envelope(
        {
          id: crypto.randomUUID(),
          studio_type: body.studio_type,
          title: body.title,
          status: "ready",
          items: [],
        },
        "req_mock_batch",
      ),
      { status: 201 },
    );
  }),
  http.post(`${apiConfig.baseUrl}/creation-batches/:batchId/generate`, () =>
    HttpResponse.json(
      envelope(
        { job_id: crypto.randomUUID(), status: "queued", events_url: "/api/v2/events/mock" },
        "req_mock_generate",
      ),
      { status: 202 },
    ),
  ),
  http.post(
    `${apiConfig.baseUrl}/generation-results/:resultId/save-to-project`,
    async ({ request }) => {
      const body = (await request.json()) as { replace_mode?: string };
      if (body.replace_mode === "reject_if_occupied") {
        return HttpResponse.json(
          {
            error: {
              code: "TARGET_SLOT_OCCUPIED",
              message: "目标位置已有当前作品",
              retryable: false,
              details: { current_version: "v2" },
            },
            request_id: "req_mock_save_conflict",
          },
          { status: 409 },
        );
      }
      return HttpResponse.json(
        envelope(
          {
            operation_id: crypto.randomUUID(),
            status: "completed",
            binding_id: crypto.randomUUID(),
          },
          "req_mock_save",
        ),
      );
    },
  ),
  http.get(
    `${apiConfig.baseUrl}/projects/:projectId/events/stream`,
    () =>
      new HttpResponse(
        `id: ${crypto.randomUUID()}\nevent: task.updated\ndata: {"status":"running"}\n\n`,
        { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" } },
      ),
  ),
];
