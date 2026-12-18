import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/applications/route";
import { NextRequest } from "next/server";

interface ApplicationResponseBody {
  error?: string;
  ok?: boolean;
  message?: string;
}

describe("POST /api/applications", () => {
  it("rejects an unknown area of interest with HTTP 400", async () => {
    const formData = new FormData();
    formData.append("interest", "blockchain");
    formData.append("name", "Jane Doe");
    formData.append("email", "jane@example.com");
    formData.append(
      "statement",
      "I want to build applied AI systems and have shipped small automation tools for my club.",
    );

    const request = new NextRequest("http://localhost:3000/api/applications", {
      method: "POST",
      body: formData,
    });

    const response = await POST(request);
    expect(response.status).toBe(400);

    const json = (await response.json()) as ApplicationResponseBody;
    expect(json.error).toBe("Invalid area of interest.");
  });

  it("rejects short or invalid email address with HTTP 400", async () => {
    const formData = new FormData();
    formData.append("name", "Jane Doe");
    formData.append("email", "not-an-email");
    formData.append(
      "statement",
      "I want to build applied AI systems and have shipped small automation tools for my club.",
    );

    const request = new NextRequest("http://localhost:3000/api/applications", {
      method: "POST",
      body: formData,
    });

    const response = await POST(request);
    expect(response.status).toBe(400);

    const json = (await response.json()) as ApplicationResponseBody;
    expect(json.error).toBe("Please provide a valid email address.");
  });

  it("rejects a statement that is too short with HTTP 400", async () => {
    const formData = new FormData();
    formData.append("name", "Jane Doe");
    formData.append("email", "jane@example.com");
    formData.append("statement", "Too short.");

    const request = new NextRequest("http://localhost:3000/api/applications", {
      method: "POST",
      body: formData,
    });

    const response = await POST(request);
    expect(response.status).toBe(400);

    const json = (await response.json()) as ApplicationResponseBody;
    expect(json.error).toBe("Statement must be between 20 and 8000 characters.");
  });

  it("accepts a valid application with HTTP 200", async () => {
    const formData = new FormData();
    formData.append("name", "Jane Doe");
    formData.append("email", "jane@example.com");
    formData.append("institution", "State Technical University");
    formData.append("interest", "ai-ml");
    formData.append(
      "statement",
      "I want to build applied AI systems and have shipped small automation tools for my club.",
    );

    const request = new NextRequest("http://localhost:3000/api/applications", {
      method: "POST",
      body: formData,
    });

    const response = await POST(request);
    expect(response.status).toBe(200);

    const json = (await response.json()) as ApplicationResponseBody;
    expect(json.ok).toBe(true);
    expect(json.message).toBe("Application received.");
  });
});
