import { describe, it, expect } from "vitest";
import { PROJECTS, UPCOMING_SLOTS, getProjectBySlug } from "@/data/projects";

describe("projects data module", () => {
  it("defines the flagship portfolio case study and two upcoming slots", () => {
    const flagship = PROJECTS.find((p) => p.slug === "taha-portfolio");
    expect(flagship).toBeDefined();
    expect(flagship?.isFlagship).toBe(true);
    expect(flagship?.techStack.length).toBeGreaterThan(0);
    expect(flagship?.problem.length).toBeGreaterThan(0);
    expect(flagship?.architecture.length).toBeGreaterThan(0);
    expect(flagship?.highlights.length).toBeGreaterThan(0);
    expect(flagship?.links.some((l) => l.href === "https://github.com/Taha9898-github/")).toBe(true);

    expect(UPCOMING_SLOTS).toHaveLength(2);
    for (const slot of UPCOMING_SLOTS) {
      expect(slot.id).toBeTruthy();
      expect(slot.title).toBeTruthy();
      expect(slot.statusLabel).toContain("به‌زودی");
    }
  });

  it("looks up projects by slug and returns undefined for unknown slugs", () => {
    expect(getProjectBySlug("taha-portfolio")?.slug).toBe("taha-portfolio");
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();
  });
});
