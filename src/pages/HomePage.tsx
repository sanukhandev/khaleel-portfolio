import { HeroSection } from "../components/sections/HeroSection";
import { ClientMarquee } from "../components/sections/ClientMarquee";
import { SelectedWorks } from "../components/sections/SelectedWorks";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { ServicesSection } from "../components/sections/ServicesSection";

export function HomePage() {
  return (
    <div class="kp-home-stack">
      <HeroSection />
      <ClientMarquee />
      <SelectedWorks />
      <TestimonialsSection />
      <ServicesSection />
    </div>
  );
}
