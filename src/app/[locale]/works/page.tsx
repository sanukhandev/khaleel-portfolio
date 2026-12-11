import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { FadeIn } from "@/components/motion/FadeIn";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("worksTitle") };
}

export default async function WorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Works");

  return (
    <div className="pt-16 lg:pt-[140px] pb-20 lg:pb-[120px]">
      <div className="border-t border-hairline" />

      <div className="container-portfolio pt-16 lg:pt-[84px]">
        <FadeIn className="mb-14 lg:mb-[84px]">
          <h1 className="font-display text-[42px] sm:text-[54px] lg:text-[62px] font-normal leading-[1.05] tracking-[-0.64px] text-black">
            {t("title")}
          </h1>
        </FadeIn>

        <div className="grid grid-cols-1 gap-x-[39px] gap-y-16 md:grid-cols-2 lg:gap-y-[100px]">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              title={t(`items.${project.slug}.title`)}
              category={t(`items.${project.slug}.category`)}
              index={idx}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
