import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

vi.mock("next/font/local", () => ({
  default: (options: { variable?: string }) => ({
    className: "mock-font",
    variable: options.variable ?? "--font-mock",
    style: { fontFamily: "mock" },
  }),
}));

if (typeof IntersectionObserver === "undefined") {
  globalThis.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
    root = null;
    rootMargin = "";
    thresholds = [];
  } as unknown as typeof globalThis.IntersectionObserver;
}
