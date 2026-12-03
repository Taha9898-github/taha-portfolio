import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import os from "node:os";
import path from "node:path";
import { render, screen } from "@testing-library/react";

const notFoundMock = vi.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});

vi.mock("next/navigation", () => ({
  notFound: () => notFoundMock(),
}));

import ProjectDetailPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/projects/[slug]/page";

describe("ProjectDetailPage (/projects/[slug])", () => {
  beforeEach(() => {
    process.env.PORTFOLIO_DATA_PATH = path.join(
      os.tmpdir(),
      `nonexistent-portfolio-${Date.now()}.json`
    );
  });

  afterEach(() => {
    delete process.env.PORTFOLIO_DATA_PATH;
  });

  it("generates static params for all published projects", async () => {
    const params = await generateStaticParams();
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
      name: /مشاهده کد منبع در GitHub|سورس کد در گیت‌هاب/,
    });
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/Taha9898-github/"
    );

    const backLink = screen.getByRole("link", {
      name: /بازگشت به پروژه‌ها/,
    });
    expect(backLink).toHaveAttribute("href", "/#projects");

    expect(
      screen.getByRole("navigation", { name: /ناوبری اصلی/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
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

  it("generates Persian SEO, OpenGraph, and Twitter metadata for valid project slugs", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "taha-portfolio" }),
    });

    expect(String(meta.title)).toContain("پورتفولیو شخصی طاها نیکوئی");
    expect(meta.description).toBeTruthy();
    expect(meta.openGraph).toMatchObject({
      type: "article",
      locale: "fa_IR",
      title: expect.stringContaining("پورتفولیو شخصی طاها نیکوئی"),
      description: meta.description,
    });
    expect(meta.twitter).toMatchObject({
      card: "summary_large_image",
      title: expect.stringContaining("پورتفولیو شخصی طاها نیکوئی"),
      description: meta.description,
    });

    const missingMeta = await generateMetadata({
      params: Promise.resolve({ slug: "unknown-project-slug" }),
    });
    expect(missingMeta).toEqual({});
  });
});
