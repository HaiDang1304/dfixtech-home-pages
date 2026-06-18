import { AboutSection } from "@/components/AboutSection";
import { HeroIntro } from "@/components/HeroIntro";
import { ServicesSection } from "@/components/ServicesSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050608] text-white">
      <HeroIntro />
      <AboutSection />
      <ServicesSection />
    </main>
  );
}
