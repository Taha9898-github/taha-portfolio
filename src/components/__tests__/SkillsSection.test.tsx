import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillsSection } from "@/components/SkillsSection";
import { SKILL_GROUPS } from "@/data/skills";

describe("SkillsSection", () => {
  it("renders categorized Skills with practical context and no percentage bars", () => {
    const { container } = render(<SkillsSection groups={SKILL_GROUPS} />);

    const section = container.querySelector("section#skills");
    expect(section).toBeInTheDocument();

    const expectedSkills = [
      "Python",
      "JavaScript / TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "HTML/CSS",
      "Git",
      "AI-Assisted Product Engineering",
    ];

    for (const skillName of expectedSkills) {
      expect(screen.getByText(skillName)).toBeInTheDocument();
    }

    for (const group of SKILL_GROUPS) {
      expect(screen.getByText(group.title)).toBeInTheDocument();
      for (const skill of group.skills) {
        expect(screen.getByText(skill.context)).toBeInTheDocument();
      }
    }

    // No percentage bars or arbitrary numeric ratings
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\b\d{1,3}%\b/);

    // Technical terms isolated with .ltr-token and dir="ltr"
    const ltrTokens = container.querySelectorAll(".ltr-token");
    expect(ltrTokens.length).toBeGreaterThanOrEqual(expectedSkills.length);
    ltrTokens.forEach((el) => {
      expect(el).toHaveAttribute("dir", "ltr");
    });
  });
});
