import { afterEach, describe, expect, it, vi } from "vitest";
import { apiRequest, apiRequestWithResponse } from "@/shared/api/client";

describe("apiRequest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("保留调用方提供的幂等键并返回 ETag", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { id: "project-1" }, request_id: "req-1" }), {
        headers: { "Content-Type": "application/json", ETag: '"project-v3"' },
        status: 200,
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const response = await apiRequestWithResponse<{ data: { id: string } }>("/projects/project-1", {
      idempotencyKey: "create-project-1",
      method: "PATCH",
      body: { title: "认识百分数" },
    });

    const request = fetchMock.mock.calls[0]?.[1] as RequestInit;
    expect(new Headers(request.headers).get("Idempotency-Key")).toBe("create-project-1");
    expect(response.etag).toBe('"project-v3"');
    expect(response.body.data.id).toBe("project-1");
  });

  it("将非 JSON 错误安全转换为标准错误", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Bad Gateway", {
          headers: { "X-Request-ID": "req-gateway" },
          status: 502,
        }),
      ),
    );

    await expect(apiRequest("/projects")).rejects.toMatchObject({
      code: "HTTP_502",
      requestId: "req-gateway",
      retryable: true,
    });
  });

  it("拒绝成功状态下不可解析的响应", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("not-json", {
          headers: { "X-Request-ID": "req-invalid" },
          status: 200,
        }),
      ),
    );

    await expect(apiRequest("/projects")).rejects.toMatchObject({
      code: "INVALID_API_RESPONSE",
      requestId: "req-invalid",
    });
  });
});
