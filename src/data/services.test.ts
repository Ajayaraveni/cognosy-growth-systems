import { describe, expect, it } from "vitest";
import { services } from "./services";

describe("Cognosy service anchors", () => {
  it("keeps all four existing service URLs and adds anchors for the two new services", () => {
    expect(services.map((service) => service.slug)).toEqual([
      "ai-automation",
      "ai-customer-engagement",
      "rag-systems",
      "custom-ai",
      "ai-governance-risk-system-safety",
      "business-growth",
    ]);
  });

  it("uses the requested Service 05 title and description", () => {
    const service = services.find((item) => item.slug === "ai-governance-risk-system-safety");

    expect(service?.title).toBe("Cybersecurity, AI Governance & Risk");
    expect(service?.what).toBe(
      "Practical cybersecurity assessments, ISO compliance readiness, and AI governance frameworks that keep your business systems secure and audit-ready.",
    );
  });
});