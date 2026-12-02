import { Navbar } from "@/components/Navbar";
import { HeroShell } from "@/components/HeroShell";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F8]">
      <Navbar />
      <main>
        <HeroShell />
      </main>
    </div>
  );
}
