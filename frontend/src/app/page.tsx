import { AboutSection } from "@/components/AboutSection";
import { ContactCTASection } from "@/components/ContactCTASection";
import { Footer } from "@/components/Footer";
import { HeroIntro } from "@/components/HeroIntro";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TechStackMarquee } from "@/components/TechStackMarquee";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { WorkPreviewSection } from "@/components/WorkPreviewSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <HeroIntro />
      <div className="site-content-background relative flow-root">
        <AboutSection />
        <TechStackMarquee />
        <ServicesSection />
        <ProcessSection />
        <WhyChooseUsSection />
        <WorkPreviewSection />
        <ContactCTASection />
        <Footer />
      </div>
    </main>
  );
}
