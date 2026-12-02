import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import RootLayout, { metadata } from "@/app/layout";

describe("RootLayout", () => {
  it("renders html with lang='fa', dir='rtl', Obsidian background, and Arad/Rooyin font variables", () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <main>محتوای نمونه</main>
      </RootLayout>
    );

    expect(html).toContain('lang="fa"');
    expect(html).toContain('dir="rtl"');
    expect(html).toContain("--font-arad");
    expect(html).toContain("--font-rooyin");
    expect(html).toContain("bg-[#07070A]");
    expect(html).toContain("محتوای نمونه");
  });

  it("exports complete Persian SEO, OpenGraph, Twitter, and robots metadata", () => {
    expect(metadata.metadataBase).toBeInstanceOf(URL);
    expect(String(metadata.title)).toContain("طاها نیکوئی");
    expect(metadata.description).toContain("طاها نیکوئی");
    expect(metadata.keywords).toEqual(
      expect.arrayContaining(["طاها نیکوئی", "Next.js", "TypeScript"])
    );
    expect(metadata.authors).toEqual(
      expect.arrayContaining([expect.objectContaining({ name: "طاها نیکوئی" })])
    );
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      locale: "fa_IR",
      title: expect.stringContaining("طاها نیکوئی"),
      description: expect.stringContaining("طاها نیکوئی"),
      siteName: "طاها نیکوئی",
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      title: expect.stringContaining("طاها نیکوئی"),
      description: expect.stringContaining("طاها نیکوئی"),
    });
  });
});
