import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex flex-col gap-16 lg:gap-[100px]">
      <HeroSection />
      <ClientMarquee />
      <SelectedWorks />
      <TestimonialsSection />
      <ServicesSection />
    </div>
  );
}
