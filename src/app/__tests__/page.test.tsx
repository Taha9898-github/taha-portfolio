import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders Taha Nikoee hero identity, LTR-isolated tech terms, and section anchors", () => {
    const { container } = render(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /طاها نیکوئی/ })
    ).toBeInTheDocument();
    expect(screen.getByText(/۱۷ ساله/)).toBeInTheDocument();
    expect(screen.getByText(/طراح وب و توسعه‌دهنده محصولات دیجیتال/)).toBeInTheDocument();

    const ltrElements = container.querySelectorAll('[dir="ltr"]');
    expect(ltrElements.length).toBeGreaterThan(0);

    const projectCta = screen.getByRole("link", { name: /مشاهده پروژه‌ها/ });
    expect(projectCta).toHaveAttribute("href", "#projects");

    const contactCta = screen.getByRole("link", { name: /گفت‌وگو و همکاری/ });
    expect(contactCta).toHaveAttribute("href", "#contact");
  });
});
