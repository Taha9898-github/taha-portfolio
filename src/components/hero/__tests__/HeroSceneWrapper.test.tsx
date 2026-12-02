import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { HeroSceneWrapper } from "@/components/hero/HeroSceneWrapper";

vi.mock("@/components/hero/HeroScene3D", () => ({
  default: () => <div data-testid="hero-scene-3d">3D Scene</div>,
}));

function mockEnvironment({
  reducedMotion = false,
  mobileViewport = false,
  webglAvailable = true,
}: {
  reducedMotion?: boolean;
  mobileViewport?: boolean;
  webglAvailable?: boolean;
}) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches:
        (query.includes("prefers-reduced-motion: reduce") && reducedMotion) ||
        (query.includes("max-width: 767px") && mobileViewport),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    ((contextId: string) => {
      if (webglAvailable && (contextId === "webgl2" || contextId === "webgl")) {
        return {} as WebGLRenderingContext;
      }
      return null;
    }) as typeof HTMLCanvasElement.prototype.getContext
  );
}

describe("HeroSceneWrapper", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the 3D scene on capable desktop viewports with WebGL and motion allowed", async () => {
    mockEnvironment({
      reducedMotion: false,
      mobileViewport: false,
      webglAvailable: true,
    });

    render(<HeroSceneWrapper />);

    await waitFor(() => {
      expect(screen.getByTestId("hero-scene-3d")).toBeInTheDocument();
    });
  });

  it("falls back to the static ambient orb when prefers-reduced-motion is active", () => {
    mockEnvironment({
      reducedMotion: true,
      mobileViewport: false,
      webglAvailable: true,
    });

    render(<HeroSceneWrapper />);

    expect(screen.getByTestId("hero-fallback-orb")).toBeInTheDocument();
    expect(screen.queryByTestId("hero-scene-3d")).not.toBeInTheDocument();
  });

  it("falls back to the static ambient orb on constrained mobile viewports", () => {
    mockEnvironment({
      reducedMotion: false,
      mobileViewport: true,
      webglAvailable: true,
    });

    render(<HeroSceneWrapper />);

    expect(screen.getByTestId("hero-fallback-orb")).toBeInTheDocument();
    expect(screen.queryByTestId("hero-scene-3d")).not.toBeInTheDocument();
  });

  it("falls back to the static ambient orb when WebGL is unavailable", () => {
    mockEnvironment({
      reducedMotion: false,
      mobileViewport: false,
      webglAvailable: false,
    });

    render(<HeroSceneWrapper />);

    expect(screen.getByTestId("hero-fallback-orb")).toBeInTheDocument();
    expect(screen.queryByTestId("hero-scene-3d")).not.toBeInTheDocument();
  });
});
