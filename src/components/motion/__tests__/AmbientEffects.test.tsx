import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

let mockReduceMotion = false;
vi.mock("framer-motion", async () => {
  const actual =
    await vi.importActual<typeof import("framer-motion")>("framer-motion");
  return {
    ...actual,
    useReducedMotion: () => mockReduceMotion,
  };
});

import { AmbientEffects } from "../AmbientEffects";

describe("AmbientEffects", () => {
  beforeEach(() => {
    mockReduceMotion = false;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(pointer: fine)",
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  it("renders scroll progress bar and cursor aura when motion is allowed and pointer is fine", () => {
    render(<AmbientEffects />);
    expect(screen.getByTestId("scroll-progress-bar")).toBeInTheDocument();
    expect(screen.getByTestId("cursor-aura")).toBeInTheDocument();
  });

  it("omits animated ambient effects when prefers-reduced-motion is enabled", () => {
    mockReduceMotion = true;
    render(<AmbientEffects />);
    expect(screen.queryByTestId("cursor-aura")).not.toBeInTheDocument();
    expect(screen.queryByTestId("scroll-progress-bar")).not.toBeInTheDocument();
  });
});
