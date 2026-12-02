import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import RootLayout from "@/app/layout";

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
});
