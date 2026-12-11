import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/projects";
import { getCaseStudyBySlug } from "@/data/case-studies";
import { CaseStudyRenderer } from "@/components/case-study/CaseStudyRenderer";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    PROJECTS.map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  const lang = locale === "ar" ? "ar" : "en";
  return {
    title: `${study.heroSubtitle[lang]} — Khaleel Rahman`,
    description: study.overview[lang],
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  const study = getCaseStudyBySlug(slug);
  if (!project || !study) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const tWorks = await getTranslations("Works.items");
  const tCase = await getTranslations("CaseStudy");
  const lang = locale === "ar" ? "ar" : "en";

  return (
    <CaseStudyRenderer
      study={study}
      locale={lang}
      nextProject={nextProject}
      nextProjectTitle={tWorks(`${nextProject.slug}.title`)}
      labels={{
        backToWorks: tCase("backToWorks"),
        nextProject: tCase("nextProject"),
        viewLive: tCase("viewLive"),
      }}
    />
  );
}
