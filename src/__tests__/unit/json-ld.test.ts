import { describe, expect, it } from "vitest";
import {
  organizationSchema,
  websiteSchema,
  breadcrumbSchema,
  serviceSchema,
  faqSchema,
  jobPostingSchema,
  blogSchema,
  graphSchema,
} from "@/lib/json-ld";
import { site } from "@/lib/site";
import { absoluteUrl, SITE_URL } from "@/lib/site-url";

describe("JSON-LD schema generators", () => {
  it("generates correct Organization schema", () => {
    const schema = organizationSchema();
    expect(schema["@type"]).toBe("Organization");
    expect(schema.name).toBe(site.legalName);
    expect(schema.url).toBe(SITE_URL);
  });

  it("generates correct WebSite schema", () => {
    const schema = websiteSchema();
    expect(schema["@type"]).toBe("WebSite");
    expect(schema.url).toBe(SITE_URL);
    expect(schema.publisher).toBeDefined();
  });

  it("generates correct BreadcrumbList schema", () => {
    const items = [
      { name: "Home", path: "/" },
      { name: "Platform", path: "/platform" },
    ];
    const schema = breadcrumbSchema(items);
    expect(schema["@type"]).toBe("BreadcrumbList");
    expect(Array.isArray(schema.itemListElement)).toBe(true);
    expect((schema.itemListElement as unknown[]).length).toBe(2);
  });

  it("generates FAQPage schema", () => {
    const faqs = [{ question: "What is SHRIBHUTI?", answer: "An AI technology company." }];
    const schema = faqSchema(faqs);
    expect(schema["@type"]).toBe("FAQPage");
  });

  it("generates Service schema for studio/internship services", () => {
    const schema = serviceSchema({
      slug: "studio",
      name: "Engineering Studio",
      description: "Custom AI software engineering",
      serviceType: "Software Engineering",
    });
    expect(schema["@type"]).toBe("Service");
    expect(schema.name).toBe("Engineering Studio");
  });

  it("anchors Service schema to an explicit capability path", () => {
    const schema = serviceSchema({
      slug: "technology",
      path: "/technology#ai-systems",
      name: "AI Systems",
      description: "Agents, retrieval, and decision support.",
      serviceType: "AI Systems",
    });
    expect(schema.url).toBe(absoluteUrl("/technology#ai-systems"));
    expect(schema["@id"]).toBe(`${absoluteUrl("/technology#ai-systems")}#service`);
  });

  it("generates JobPosting schema for careers", () => {
    const schema = jobPostingSchema({
      id: "agent-eng",
      title: "Agent Systems Engineer",
      description: "Build autonomous multi-agent systems",
      location: "INDIA ",
      remote: true,
      postedAt: "2026-01-01",
    });
    expect(schema["@type"]).toBe("JobPosting");
    expect(schema.title).toBe("Agent Systems Engineer");
  });

  it("generates BlogPosting graph with organization authors", () => {
    const schema = blogSchema([
      {
        headline: "Capability Compounds",
        description: "Why the group exists as a group.",
        url: absoluteUrl("/insights/capability-compounds"),
        datePublished: "2026-11-18",
        author: { name: "Shribhuti Group", type: "Organization" },
        image: absoluteUrl("/og.png"),
      },
    ]);
    const posts = schema["@graph"] as Record<string, unknown>[];
    expect(posts).toHaveLength(1);
    const [post] = posts;
    expect(post?.["@type"]).toBe("BlogPosting");
    expect(post?.author).toEqual({ "@type": "Organization", name: "Shribhuti Group" });
  });

  it("merges multiple schemas into a unified @graph array", () => {
    const org = organizationSchema();
    const web = websiteSchema();
    const combined = graphSchema([org, web]);
    expect(combined["@graph"]).toEqual([org, web]);
  });
});
