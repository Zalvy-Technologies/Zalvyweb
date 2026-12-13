import { describe, expect, it, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

import { POST as postAnalytics } from "@/app/api/analytics/route";
import { POST as postVitals } from "@/app/api/vitals/route";
import { recordAnalyticsEvent } from "@/lib/analytics";

// The route contract is under test, not the storage write — the Prisma layer
// has no database in CI. `src/__tests__/unit/analytics.test.ts` covers the
// real sanitizer.
vi.mock("@/lib/analytics", () => ({
  recordAnalyticsEvent: vi.fn().mockResolvedValue(undefined),
}));

const mockedRecord = vi.mocked(recordAnalyticsEvent);

function analyticsRequest(body: unknown): NextRequest {
  return new NextRequest("http://localhost:3000/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/analytics", () => {
  beforeEach(() => {
    mockedRecord.mockClear();
  });

  it("accepts a pageview with HTTP 204", async () => {
    const response = await postAnalytics(analyticsRequest({ type: "pageview", path: "/technology" }));
    expect(response.status).toBe(204);
    expect(mockedRecord).toHaveBeenCalledTimes(1);
    expect(mockedRecord).toHaveBeenCalledWith(
      expect.objectContaining({ type: "pageview", path: "/technology" }),
    );
  });

  it("accepts a named event with its label", async () => {
    const response = await postAnalytics(
      analyticsRequest({ type: "event", path: "/contact", label: "contact_start" }),
    );
    expect(response.status).toBe(204);
    expect(mockedRecord).toHaveBeenCalledWith(
      expect.objectContaining({ type: "event", path: "/contact", name: "contact_start" }),
    );
  });

  it("rejects an unknown event type with HTTP 400", async () => {
    const response = await postAnalytics(analyticsRequest({ type: "page-view", path: "/" }));
    expect(response.status).toBe(400);
    expect(mockedRecord).not.toHaveBeenCalled();
  });

  it("rejects a missing path with HTTP 400", async () => {
    const response = await postAnalytics(analyticsRequest({ type: "pageview" }));
    expect(response.status).toBe(400);
    expect(mockedRecord).not.toHaveBeenCalled();
  });

  it("rejects a malformed payload with HTTP 400", async () => {
    const response = await postAnalytics(analyticsRequest("not-json{"));
    expect(response.status).toBe(400);
    expect(mockedRecord).not.toHaveBeenCalled();
  });

  it("rejects an oversized label with HTTP 400", async () => {
    const response = await postAnalytics(
      analyticsRequest({ type: "event", path: "/", label: "x".repeat(101) }),
    );
    expect(response.status).toBe(400);
    expect(mockedRecord).not.toHaveBeenCalled();
  });
});

describe("POST /api/vitals", () => {
  beforeEach(() => {
    mockedRecord.mockClear();
  });

  it("persists a valid metric through the analytics pipe with HTTP 204", async () => {
    const request = new NextRequest("http://localhost:3000/api/vitals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: "v1",
        name: "LCP",
        value: 1400,
        rating: "good",
        delta: 1400,
        page: "/",
        ts: Date.now(),
      }),
    });
    const response = await postVitals(request);
    expect(response.status).toBe(204);
    expect(mockedRecord).toHaveBeenCalledWith(
      expect.objectContaining({ type: "web_vital", name: "LCP", value: 1400, rating: "good" }),
    );
  });

  it("accepts real-user INP without collecting interaction targets or other PII", async () => {
    const request = new NextRequest("http://localhost:3000/api/vitals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: "v2",
        name: "INP",
        value: 184,
        rating: "good",
        delta: 184,
        page: "/contact",
        ts: Date.now(),
      }),
    });
    const response = await postVitals(request);
    expect(response.status).toBe(204);
    expect(mockedRecord).toHaveBeenCalledWith({
      type: "web_vital",
      path: "/contact",
      name: "INP",
      value: 184,
      rating: "good",
    });
  });

  it("rejects a malformed metric with HTTP 400", async () => {
    const request = new NextRequest("http://localhost:3000/api/vitals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "LCP" }),
    });
    const response = await postVitals(request);
    expect(response.status).toBe(400);
    expect(mockedRecord).not.toHaveBeenCalled();
  });
});
