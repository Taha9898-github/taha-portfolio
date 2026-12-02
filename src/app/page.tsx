import { Navbar } from "@/components/Navbar";
import { HeroShell } from "@/components/HeroShell";
import { ProjectsSection } from "@/components/ProjectsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F8]">
      <Navbar />
      <main>
        <HeroShell />
        <ProjectsSection />
      </main>
    </div>
  );
}
