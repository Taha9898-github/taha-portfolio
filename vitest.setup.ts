import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

vi.mock("next/font/local", () => ({
  default: (options: { variable?: string }) => ({
    className: "mock-font",
    variable: options.variable ?? "--font-mock",
    style: { fontFamily: "mock" },
  }),
}));
