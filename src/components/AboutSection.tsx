import { Compass, Cpu, Sparkles } from "lucide-react";
import { Reveal, SpotlightCard } from "@/components/motion/MotionPrimitives";
import type { Profile } from "@/data/profile";

interface AboutSectionProps {
  readonly profile: Profile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 text-xs font-medium text-[#60A5FA]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>درباره من</span>
              </span>
              <h2
                id="about-heading"
                className="font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
              >
                {profile.name} —{" "}
                <span className="text-[#8B5CF6]">{profile.ageLabel}</span>
              </h2>
            </div>

            <p
              dir="ltr"
              className="ltr-token text-xs font-medium tracking-wider text-zinc-400 uppercase"
            >
              {profile.englishName}
            </p>
          </div>
        </Reveal>

        {/* Editorial / Bento Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Primary Identity & Mindset Card */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <SpotlightCard className="h-full p-6 backdrop-blur-xl sm:p-8">
              <article className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -left-20 h-52 w-52 rounded-full bg-[#3B82F6]/15 blur-3xl"
                />
                <div className="relative space-y-5">
                  <p className="text-sm font-medium text-[#60A5FA]">
                    {profile.role}
                  </p>
                  <p className="text-lg leading-8 font-medium text-white sm:text-xl sm:leading-9">
                    {profile.headline}
                  </p>

                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                    {profile.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-white/10 bg-[#14141E]/80 p-4 transition-colors hover:border-white/20"
                      >
                        <p className="text-xs text-zinc-400">{item.label}</p>
                        <p
                          className={`mt-1 font-display text-lg font-bold ${
                            item.accent === "violet"
                              ? "text-[#8B5CF6]"
                              : "text-[#60A5FA]"
                          }`}
                        >
                          {item.value}
                        </p>
                        <p className="mt-1.5 text-xs leading-5 text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </SpotlightCard>
          </Reveal>

          {/* Learning Journey & Product Focus Column */}
          <Reveal delay={0.1} className="flex flex-col gap-4 lg:col-span-5">
            <SpotlightCard className="flex-1 p-6 backdrop-blur-xl">
              <article>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#60A5FA]">
                    <Compass className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {profile.journey.title}
                  </h3>
                </div>
                <p className="text-sm leading-7 text-zinc-300">
                  {profile.journey.summary}
                </p>
                {profile.journey.tokens && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profile.journey.tokens.map((token) => (
                      <span
                        key={token}
                        dir="ltr"
                        className="ltr-token rounded-md border border-white/10 bg-[#14141E] px-2.5 py-1 text-xs text-zinc-300"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(124, 58, 237, 0.16)"
              className="flex-1 p-6 backdrop-blur-xl hover:border-[#7C3AED]/40"
            >
              <article>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#7C3AED]/15 text-[#8B5CF6]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {profile.focus.title}
                  </h3>
                </div>
                <p className="text-sm leading-7 text-zinc-300">
                  {profile.focus.summary}
                </p>
                {profile.focus.tokens && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profile.focus.tokens.map((token) => (
                      <span
                        key={token}
                        dir="ltr"
                        className="ltr-token rounded-md border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-2.5 py-1 text-xs text-[#C4B5FD]"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
