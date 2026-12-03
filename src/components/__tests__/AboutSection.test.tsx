import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AboutSection } from "@/components/AboutSection";
import { PROFILE } from "@/data/profile";

describe("AboutSection", () => {
  it("renders Taha Nikoee's Profile narrative, 17-year-old starting point, learning journey, and focus", () => {
    const { container } = render(<AboutSection profile={PROFILE} />);

    const section = container.querySelector("section#about");
    expect(section).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: /طاها نیکوئی.*۱۷ ساله/ })
    ).toBeInTheDocument();
    expect(screen.getByText(PROFILE.headline)).toBeInTheDocument();
    expect(screen.getByText(PROFILE.journey.summary)).toBeInTheDocument();
    expect(screen.getByText(PROFILE.focus.summary)).toBeInTheDocument();

    const ltrTokens = container.querySelectorAll(".ltr-token");
    expect(ltrTokens.length).toBeGreaterThan(0);
    ltrTokens.forEach((el) => {
      expect(el).toHaveAttribute("dir", "ltr");
    });
  });
});
