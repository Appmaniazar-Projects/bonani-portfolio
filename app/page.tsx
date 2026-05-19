import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { FounderLetterSection } from "@/components/founder-letter-section";
import { PhilosophySection } from "@/components/philosophy-section";
import { ExperiencesSection } from "@/components/experiences-section";
import { MastersCircleSection } from "@/components/masters-circle-section";
import { LegacySection } from "@/components/legacy-section";
import { IntegratedWorldSection } from "@/components/integrated-world-section";
import { BookingSection } from "@/components/booking-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FounderLetterSection />
      <PhilosophySection />
      <ExperiencesSection />
      <MastersCircleSection />
      <LegacySection />
      <IntegratedWorldSection />
      <BookingSection />
      <Footer />
    </main>
  );
}
