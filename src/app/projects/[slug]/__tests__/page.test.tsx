import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

const notFoundMock = vi.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});

vi.mock("next/navigation", () => ({
  notFound: () => notFoundMock(),
}));

import ProjectDetailPage, {
  generateStaticParams,
} from "@/app/projects/[slug]/page";

describe("ProjectDetailPage (/projects/[slug])", () => {
  it("generates static params for all published projects", () => {
    const params = generateStaticParams();
    expect(params).toContainEqual({ slug: "taha-portfolio" });
  });

  it("renders full case study sections, tech stack, external links, and back link", async () => {
    const element = await ProjectDetailPage({
      params: Promise.resolve({ slug: "taha-portfolio" }),
    });
    render(element);

    expect(
      screen.getByRole("heading", { level: 1, name: /پورتفولیو شخصی طاها نیکوئی/ })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /مسئله و هدف/ })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /معماری و راه‌حل فنی/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /نکات کلیدی پیاده‌سازی/ })
    ).toBeInTheDocument();

    expect(screen.getByText("Next.js")).toBeInTheDocument();

    const githubLink = screen.getByRole("link", {
      name: /مشاهده کد منبع در GitHub/,
    });
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/Taha9898-github/"
    );

    const backLink = screen.getByRole("link", {
      name: /بازگشت به پروژه‌ها/,
    });
    expect(backLink).toHaveAttribute("href", "/#projects");
  });

  it("calls notFound() when slug does not match any published project", async () => {
    notFoundMock.mockClear();
    await expect(
      ProjectDetailPage({
        params: Promise.resolve({ slug: "unknown-project-slug" }),
      })
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFoundMock).toHaveBeenCalledTimes(1);
  });
});
