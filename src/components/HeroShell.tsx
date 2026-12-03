import { ArrowLeft, Sparkles } from "lucide-react";
import { HeroSceneWrapper } from "@/components/hero/HeroSceneWrapper";
import { Reveal } from "@/components/motion/MotionPrimitives";

const TECH_HIGHLIGHTS = ["Next.js", "TypeScript", "Tailwind CSS", "UI/UX"] as const;

export function HeroShell() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      {/* Architectural dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
      />

      {/* Ambient Obsidian studio aurora glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 -z-10 h-80 w-80 animate-pulse rounded-full bg-[#3B82F6]/20 blur-[120px] [animation-duration:7s]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-80 w-80 animate-pulse rounded-full bg-[#7C3AED]/20 blur-[120px] [animation-delay:2s] [animation-duration:9s]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E14]/90 px-3.5 py-1.5 text-xs font-medium text-zinc-300">
              <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>طراح وب و توسعه‌دهنده محصولات دیجیتال</span>
              <span className="text-zinc-600">•</span>
              <span className="text-[#8B5CF6]">۱۷ ساله</span>
            </div>

            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              طاها{" "}
              <span className="bg-gradient-to-l from-[#60A5FA] via-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
                نیکوئی
              </span>
            </h1>

            <p className="text-base leading-8 text-zinc-300 sm:text-lg sm:leading-9">
              ساخت رابط‌های کاربری دقیق، سریع و مدرن با{" "}
              <span dir="ltr" className="ltr-token font-medium text-[#60A5FA]">
                Next.js
              </span>{" "}
              و{" "}
              <span dir="ltr" className="ltr-token font-medium text-[#8B5CF6]">
                TypeScript
              </span>
              ؛ ترکیب طراحی بصری مینیمال با مهندسی محصول و جریان کار هوشمند.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_26px_rgba(59,130,246,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(124,58,237,0.45)]"
              >
                <span>مشاهده پروژه‌ها</span>
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#0E0E14] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-[#3B82F6]/50 hover:text-white"
              >
                گفت‌وگو و همکاری
              </a>
            </div>

            <ul
              aria-label="فناوری‌های اصلی"
              className="flex flex-wrap items-center gap-2.5 pt-4"
            >
              {TECH_HIGHLIGHTS.map((tech) => (
                <li
                  key={tech}
                  dir="ltr"
                  className="ltr-token rounded-lg border border-white/10 bg-[#0E0E14]/80 px-3 py-1 text-xs font-medium text-zinc-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="h-72 w-full sm:h-80 lg:col-span-5 lg:h-[420px]">
            <HeroSceneWrapper />
          </div>
        </div>
      </div>
    </section>
  );
}
