import { ExternalLink, FileText, Github, Sparkles } from "lucide-react";
import type { ProjectLink } from "@/data/projects";

const LINK_ICONS: Record<ProjectLink["kind"], typeof ExternalLink> = {
  github: Github,
  live: ExternalLink,
  docs: FileText,
};

export function FlagshipBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3 py-1 text-xs font-medium text-[#60A5FA]">
      <Sparkles className="h-3.5 w-3.5" />
      <span>مطالعه موردی شاخص</span>
    </span>
  );
}

interface ProjectLinksProps {
  readonly links: readonly ProjectLink[];
  readonly variant?: "inline" | "button";
}

export function ProjectLinks({ links, variant = "inline" }: ProjectLinksProps) {
  return (
    <>
      {links.map((link) => {
        const Icon = LINK_ICONS[link.kind];
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              variant === "button"
                ? "inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#3B82F6]/20 transition-transform hover:-translate-y-0.5 sm:text-sm"
                : "inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-[#60A5FA] sm:text-sm"
            }
          >
            <span>{link.label}</span>
            <Icon className={variant === "button" ? "h-4 w-4" : "h-3.5 w-3.5"} />
          </a>
        );
      })}
    </>
  );
}
