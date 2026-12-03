import { Navbar } from "@/components/Navbar";
import { HeroShell } from "@/components/HeroShell";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { getPortfolioData } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F8]">
      <Navbar />
      <main>
        <HeroShell />
        <AboutSection profile={data.profile} />
        <SkillsSection groups={data.skillGroups} />
        <ProjectsSection
          projects={data.projects}
          upcomingSlots={data.upcomingSlots}
        />
        <ContactSection channels={data.contactChannels} />
      </main>
      <Footer />
    </div>
  );
}
