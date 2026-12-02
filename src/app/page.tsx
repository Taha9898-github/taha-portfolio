import { Navbar } from "@/components/Navbar";
import { HeroShell } from "@/components/HeroShell";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/profile";
import { SKILL_GROUPS } from "@/data/skills";
import { PROJECTS, UPCOMING_SLOTS } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F8]">
      <Navbar />
      <main>
        <HeroShell />
        <AboutSection profile={PROFILE} />
        <SkillsSection groups={SKILL_GROUPS} />
        <ProjectsSection projects={PROJECTS} upcomingSlots={UPCOMING_SLOTS} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
