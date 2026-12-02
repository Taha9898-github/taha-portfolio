import { Code2, Layers, Workflow } from "lucide-react";
import { Reveal, SpotlightCard } from "@/components/motion/MotionPrimitives";
import type { SkillGroup, SkillGroupId } from "@/data/skills";

interface SkillsSectionProps {
  readonly groups: readonly SkillGroup[];
}

const GROUP_ICONS: Record<SkillGroupId, typeof Layers> = {
  frontend: Layers,
  languages: Code2,
  workflow: Workflow,
};

export function SkillsSection({ groups }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-3 py-1 text-xs font-medium text-[#C4B5FD]">
              <span>مهارت‌ها و ابزارها</span>
            </span>
            <h2
              id="skills-heading"
              className="font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
            >
              توانمندی‌های فنی در عمل
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              به جای درصدهای نمایشی، هر مهارت بر اساس کاربرد واقعی آن در طراحی و
              ساخت محصولات دیجیتال دسته‌بندی شده است.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {groups.map((group, index) => {
            const Icon = GROUP_ICONS[group.id];
            const isViolet = group.accent === "violet";

            return (
              <Reveal key={group.id} delay={index * 0.06}>
                <SpotlightCard
                  spotlightColor={
                    isViolet
                      ? "rgba(124, 58, 237, 0.16)"
                      : "rgba(59, 130, 246, 0.16)"
                  }
                  className="h-full p-6 backdrop-blur-xl hover:border-white/20"
                >
                  <article className="flex h-full flex-col">
                    <div className="mb-5 flex items-start gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          isViolet
                            ? "bg-[#7C3AED]/15 text-[#8B5CF6]"
                            : "bg-[#3B82F6]/15 text-[#60A5FA]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-zinc-400">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    <ul className="flex flex-1 flex-col gap-3">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="rounded-xl border border-white/10 bg-[#14141E]/85 p-4 transition-colors hover:border-[#3B82F6]/35"
                        >
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <span
                              dir="ltr"
                              className={`ltr-token text-sm font-semibold ${
                                isViolet ? "text-[#C4B5FD]" : "text-[#60A5FA]"
                              }`}
                            >
                              {skill.name}
                            </span>
                          </div>
                          <p className="text-xs leading-6 text-zinc-300">
                            {skill.context}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </article>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
