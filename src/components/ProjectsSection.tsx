import Link from "next/link";
import { ArrowLeft, Clock, ExternalLink, Sparkles } from "lucide-react";
import {
  PROJECTS,
  UPCOMING_SLOTS,
  type Project,
  type UpcomingSlot,
} from "@/data/projects";

export interface ProjectsSectionProps {
  projects?: Project[];
  upcomingSlots?: UpcomingSlot[];
}

export function ProjectsSection({
  projects = PROJECTS,
  upcomingSlots = UPCOMING_SLOTS,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 text-xs font-medium text-[#60A5FA]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>پروژه‌ها و مطالعات موردی</span>
          </div>
          <h2
            id="projects-heading"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            آثار منتخب و مسیر ساخت
          </h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            نگاهی دقیق به معماری، تصمیم‌های فنی و پروژه‌هایی که در حال طراحی و توسعه هستند.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                project.isFlagship
                  ? "border-[#3B82F6]/40 bg-gradient-to-b from-[#14141E] to-[#0E0E14] shadow-lg shadow-[#3B82F6]/10 md:col-span-2 lg:col-span-2"
                  : "border-white/10 bg-[#0E0E14] hover:border-[#3B82F6]/40"
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {project.isFlagship ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3 py-1 text-xs font-medium text-[#60A5FA]">
                      <Sparkles className="h-3 w-3" />
                      <span>مطالعه موردی شاخص</span>
                    </span>
                  ) : (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
                      پروژه منتشرشده
                    </span>
                  )}
                  <span className="text-xs text-zinc-400">{project.year}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-7 text-zinc-300">
                    {project.summary}
                  </p>
                </div>

                <ul
                  aria-label={`فناوری‌های ${project.title}`}
                  className="flex flex-wrap gap-2 pt-1"
                >
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      dir="ltr"
                      className="ltr-token rounded-lg border border-white/10 bg-[#07070A]/80 px-2.5 py-1 text-xs font-medium text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`مشاهده مطالعه موردی ${project.title}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  <span>مشاهده مطالعه موردی</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>

                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-[#60A5FA] sm:text-sm"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </article>
          ))}

          {upcomingSlots.map((slot) => (
            <article
              key={slot.id}
              aria-label={slot.title}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-[#0E0E14]/60 p-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-3 py-1 text-xs font-medium text-[#8B5CF6]">
                    <Clock className="h-3 w-3" />
                    <span>{slot.statusLabel}</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-zinc-100">
                    {slot.title}
                  </h3>
                  <p className="text-sm leading-7 text-zinc-400">
                    {slot.description}
                  </p>
                </div>
              </div>

              {slot.expectedStack.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {slot.expectedStack.map((tech) => (
                    <li
                      key={tech}
                      dir="ltr"
                      className="ltr-token rounded-lg border border-white/10 bg-[#07070A]/60 px-2.5 py-1 text-xs text-zinc-400"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
