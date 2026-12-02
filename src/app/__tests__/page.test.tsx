import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders Taha Nikoee hero identity, LTR-isolated tech terms, and section anchors", async () => {
    const { container } = render(await HomePage());

    expect(
      screen.getByRole("heading", { level: 1, name: /طاها نیکوئی/ })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/۱۷ ساله/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/طراح وب و توسعه‌دهنده محصولات دیجیتال/).length).toBeGreaterThanOrEqual(1);

    for (const id of ["about", "skills", "projects", "contact"]) {
      const section = container.querySelector(`section#${id}`);
      expect(section).toBeInTheDocument();
      expect(section).toHaveClass("scroll-mt-24");
    }
    expect(screen.getByText("AI-Assisted Product Engineering")).toBeInTheDocument();

    const ltrElements = container.querySelectorAll('[dir="ltr"]');
    expect(ltrElements.length).toBeGreaterThan(0);

    const projectCta = screen.getByRole("link", { name: /مشاهده پروژه‌ها/ });
    expect(projectCta).toHaveAttribute("href", "#projects");

    const contactCta = screen.getByRole("link", { name: /گفت‌وگو و همکاری/ });
    expect(contactCta).toHaveAttribute("href", "#contact");
  });

  it("renders a responsive footer with quick section links and Taha Nikoee copyright", async () => {
    render(await HomePage());

    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
    expect(footer).toHaveTextContent(/طاها نیکوئی/);
    expect(footer).toHaveTextContent(/Taha Nikoee/);

    const footerLinks = within(footer).getAllByRole("link");
    const hrefs = footerLinks.map((link) => link.getAttribute("href"));
    for (const target of ["/#about", "/#skills", "/#projects", "/#contact"]) {
      expect(hrefs).toContain(target);
    }
  });
});
