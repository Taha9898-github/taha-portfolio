import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  const title = `${project.title} | طاها نیکوئی`;

  return {
    title,
    description: project.summary,
    openGraph: {
      type: "article",
      locale: "fa_IR",
      title,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F8]">
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E0E14] px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#3B82F6]/50 hover:text-white sm:text-sm"
          >
            <ArrowRight className="h-4 w-4" />
            <span>بازگشت به پروژه‌ها</span>
          </Link>
        </div>

        <header className="space-y-6 border-b border-white/10 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            {project.isFlagship && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3 py-1 text-xs font-medium text-[#60A5FA]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>مطالعه موردی شاخص</span>
              </span>
            )}
            <span className="rounded-full border border-white/10 bg-[#0E0E14] px-3 py-1 text-xs text-zinc-300">
              {project.role}
            </span>
            <span className="text-xs text-zinc-400">{project.year}</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-sm font-medium text-[#60A5FA] sm:text-base">
              {project.subtitle}
            </p>
            <p className="text-base leading-8 text-zinc-300 sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <ul
              aria-label="فناوری‌های استفاده‌شده"
              className="flex flex-wrap gap-2"
            >
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  dir="ltr"
                  className="ltr-token rounded-lg border border-white/10 bg-[#0E0E14] px-3 py-1 text-xs font-medium text-zinc-300"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#3B82F6]/20 transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </header>

        <div className="mt-12 space-y-10">
          <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-6 sm:p-8">
            <h2 className="mb-4 font-display text-xl font-bold text-white sm:text-2xl">
              مسئله و هدف
            </h2>
            <p className="text-sm leading-8 text-zinc-300 sm:text-base">
              {project.problem}
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-6 sm:p-8">
            <h2 className="mb-4 font-display text-xl font-bold text-white sm:text-2xl">
              معماری و راه‌حل فنی
            </h2>
            <p className="text-sm leading-8 text-zinc-300 sm:text-base">
              {project.architecture}
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-6 sm:p-8">
            <h2 className="mb-5 font-display text-xl font-bold text-white sm:text-2xl">
              نکات کلیدی پیاده‌سازی
            </h2>
            <ul className="space-y-3.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm leading-7 text-zinc-300 sm:text-base"
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#60A5FA]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
