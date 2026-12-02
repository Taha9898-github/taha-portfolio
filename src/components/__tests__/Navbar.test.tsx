import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Navbar } from "@/components/Navbar";

describe("Navbar", () => {
  it("renders brand identity and section links (/#about, /#skills, /#projects, /#contact)", () => {
    render(<Navbar />);

    expect(screen.getByText("طاها نیکوئی")).toBeInTheDocument();

    const expectedHrefs = ["/#about", "/#skills", "/#projects", "/#contact"];
    const links = screen.getAllByRole("link");
    const hrefs = links.map((link) => link.getAttribute("href"));

    for (const target of expectedHrefs) {
      expect(hrefs).toContain(target);
    }
  });

  it("toggles mobile navigation drawer on menu button click", () => {
    render(<Navbar />);

    const toggleButton = screen.getByRole("button", { name: /منو/i });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");

    const mobileNav = screen.getByRole("navigation", { name: /منوی موبایل/i });
    expect(mobileNav).toBeInTheDocument();

    fireEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
  });
});
