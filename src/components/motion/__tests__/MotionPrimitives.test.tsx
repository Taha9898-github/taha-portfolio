import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { useReducedMotion } from "framer-motion";
import { Reveal, SpotlightCard } from "@/components/motion/MotionPrimitives";

vi.mock("framer-motion", async () => {
  const actual = await vi.importActual<typeof import("framer-motion")>("framer-motion");
  return {
    ...actual,
    useReducedMotion: vi.fn(() => false),
  };
});

const mockedUseReducedMotion = vi.mocked(useReducedMotion);

describe("MotionPrimitives", () => {
  beforeEach(() => {
    mockedUseReducedMotion.mockReturnValue(false);
  });

  describe("Reveal", () => {
    it("renders children with motion enabled when prefers-reduced-motion is false", () => {
      render(
        <Reveal>
          <p>محتوای قابل نمایش</p>
        </Reveal>
      );

      const content = screen.getByText("محتوای قابل نمایش");
      expect(content).toBeInTheDocument();
      expect(content.parentElement).toHaveAttribute("data-reduced-motion", "false");
    });

    it("disables reveal motion when prefers-reduced-motion is true", () => {
      mockedUseReducedMotion.mockReturnValue(true);

      render(
        <Reveal>
          <p>محتوای ایستا</p>
        </Reveal>
      );

      const content = screen.getByText("محتوای ایستا");
      expect(content).toBeInTheDocument();
      expect(content.parentElement).toHaveAttribute("data-reduced-motion", "true");
    });
  });

  describe("SpotlightCard", () => {
    it("renders children and tracks pointer movement for the spotlight overlay when motion is allowed", () => {
      render(
        <SpotlightCard className="custom-card">
          <span>کارت نمونه</span>
        </SpotlightCard>
      );

      const card = screen.getByText("کارت نمونه").closest("[data-reduced-motion]");
      expect(card).toHaveAttribute("data-reduced-motion", "false");
      expect(card).toHaveClass("custom-card");

      const overlay = screen.getByTestId("spotlight-overlay");
      expect(overlay).toBeInTheDocument();

      if (card) {
        vi.spyOn(card, "getBoundingClientRect").mockReturnValue({
          left: 0,
          top: 0,
          width: 200,
          height: 100,
          right: 200,
          bottom: 100,
          x: 0,
          y: 0,
          toJSON: () => {},
        });
        fireEvent.mouseMove(card, { clientX: 80, clientY: 40 });
      }

      expect(overlay.getAttribute("style")).toContain("80px 40px");
    });

    it("omits interactive spotlight overlay when prefers-reduced-motion is true", () => {
      mockedUseReducedMotion.mockReturnValue(true);

      render(
        <SpotlightCard>
          <span>کارت بدون حرکت</span>
        </SpotlightCard>
      );

      const card = screen.getByText("کارت بدون حرکت").closest("[data-reduced-motion]");
      expect(card).toHaveAttribute("data-reduced-motion", "true");
      expect(screen.queryByTestId("spotlight-overlay")).not.toBeInTheDocument();
    });
  });
});
