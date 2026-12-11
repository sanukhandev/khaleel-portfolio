import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FEATURED_PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { FadeIn } from "@/components/motion/FadeIn";

export function SelectedWorks() {
  const t = useTranslations("Home.SelectedWorks");
  const tWorks = useTranslations("Works.items");

  return (
    <section id="selected-works" className="w-full scroll-mt-24">
      <div className="border-t border-hairline" />

      <div className="container-portfolio pt-16 lg:pt-[84px] pb-20 lg:pb-[100px]">
        {/* Section Header */}
        <FadeIn className="mb-14 lg:mb-[84px] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[38px] sm:text-[50px] lg:text-[62px] font-normal leading-[1.05] tracking-[-0.64px] text-black">
            {t("title")}
          </h2>

          <Link
            href="/works"
            className="group inline-flex items-center gap-2 font-display text-[16px] font-semibold leading-[22px] tracking-[-0.64px] text-black transition-opacity hover:opacity-70"
          >
            <span>{t("seeAll")}</span>
            <ArrowIcon
              variant="dark"
              className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </FadeIn>

        {/* 2x2 Featured Grid */}
        <div className="grid grid-cols-1 gap-x-[39px] gap-y-16 md:grid-cols-2 lg:gap-y-[100px]">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              title={tWorks(`${project.slug}.title`)}
              category={tWorks(`${project.slug}.category`)}
              index={idx}
            />
          ))}
        </div>
      </div>

      <div className="border-b border-hairline" />
    </section>
  );
}
