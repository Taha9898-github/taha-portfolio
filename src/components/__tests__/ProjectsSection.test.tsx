import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectsSection } from "@/components/ProjectsSection";
import type { Project, UpcomingSlot } from "@/data/projects";

describe("ProjectsSection", () => {
  it("renders the flagship case study and two upcoming slots by default", () => {
    const { container } = render(<ProjectsSection />);

    const section = container.querySelector("section#projects");
    expect(section).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /پورتفولیو شخصی طاها نیکوئی/ })
    ).toBeInTheDocument();
    expect(screen.getByText(/مطالعه موردی شاخص/)).toBeInTheDocument();

    const detailLink = screen.getByRole("link", {
      name: /مشاهده مطالعه موردی/,
    });
    expect(detailLink).toHaveAttribute("href", "/projects/taha-portfolio");

    const githubLink = screen.getByRole("link", {
      name: /مشاهده کد منبع در GitHub/,
    });
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/Taha9898-github/"
    );

    const upcomingBadges = screen.getAllByText("به‌زودی");
    expect(upcomingBadges).toHaveLength(2);
  });

  it("scales cleanly to unlimited projects and upcoming slots without layout changes", () => {
    const manyProjects: Project[] = Array.from({ length: 4 }, (_, idx) => ({
      slug: `project-${idx + 1}`,
      title: `پروژه شماره ${idx + 1}`,
      subtitle: `زیرعنوان ${idx + 1}`,
      summary: `خلاصه پروژه ${idx + 1}`,
      year: "۱۴۰۴",
      role: "توسعه‌دهنده",
      techStack: ["Next.js", "TypeScript"],
      problem: "مسئله",
      architecture: "معماری",
      highlights: ["نکته اول"],
      links: [
        {
          label: "GitHub",
          href: `https://github.com/Taha9898-github/project-${idx + 1}`,
          kind: "github",
        },
      ],
    }));

    const manySlots: UpcomingSlot[] = Array.from({ length: 5 }, (_, idx) => ({
      id: `slot-${idx + 1}`,
      title: `پروژه آتی ${idx + 1}`,
      description: `توضیح پروژه آتی ${idx + 1}`,
      statusLabel: "به‌زودی",
      expectedStack: ["React"],
    }));

    render(<ProjectsSection projects={manyProjects} upcomingSlots={manySlots} />);

    for (let i = 1; i <= 4; i++) {
      expect(
        screen.getByRole("heading", { name: `پروژه شماره ${i}` })
      ).toBeInTheDocument();
      const link = screen.getByRole("link", {
        name: `مشاهده مطالعه موردی پروژه شماره ${i}`,
      });
      expect(link).toHaveAttribute("href", `/projects/project-${i}`);
    }

    for (let i = 1; i <= 5; i++) {
      expect(
        screen.getByRole("heading", { name: `پروژه آتی ${i}` })
      ).toBeInTheDocument();
    }
    expect(screen.getAllByText("به‌زودی")).toHaveLength(5);
  });
});
