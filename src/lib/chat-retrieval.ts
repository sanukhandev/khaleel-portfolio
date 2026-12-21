import { CASE_STUDIES } from "../data/case-studies";
import { TOOL_ITEMS } from "../data/portfolio";
import { RESUME_CONTEXT } from "../data/resume-context";
import type { AppLocale } from "../i18n/locale";
import enMessages from "../messages/en.json";
import arMessages from "../messages/ar.json";

export interface ChatDocument {
  title: string;
  text: string;
}

export function buildDocuments(locale: AppLocale): ChatDocument[] {
  const about = (locale === "ar" ? arMessages : enMessages).About;
  const profile = [
    ...[about.bioP1, about.bioP2, about.philosophyP1, about.philosophyP2].map((text) => ({ title: "Profile", text })),
    ...Object.values(about.experience).map(({ company, role, period, description }) => ({
      title: `${company} — ${role}`,
      text: `${period}. ${description}`,
    })),
    ...Object.values(about.pillars).map(({ title, description }) => ({ title, text: description })),
    { title: "Skills", text: RESUME_CONTEXT[locale].skills },
    { title: "Tools", text: [...TOOL_ITEMS.map(({ name }) => name), RESUME_CONTEXT[locale].tools].join(". ") },
    { title: "Resume summary", text: RESUME_CONTEXT[locale].summary },
    ...RESUME_CONTEXT[locale].experience.map((text) => ({ title: "Resume experience", text })),
    ...RESUME_CONTEXT[locale].projects.map((text) => ({ title: "Resume project", text })),
    ...RESUME_CONTEXT[locale].education.map((text) => ({ title: "Education", text })),
    ...RESUME_CONTEXT[locale].certifications.map((text) => ({ title: "Certification", text })),
  ];

  const projects = Object.values(CASE_STUDIES).flatMap((study) => {
    const title = study.heroSubtitle[locale];
    const intro = [
      study.heroHeading[locale],
      study.overview[locale],
      ...study.metadata.map(({ label, value }) => `${label[locale]}: ${value[locale]}`),
    ].join(" ");
    return [
      { title, text: intro },
      ...study.sections.map((section) => {
        const details =
          section.type === "text-block"
            ? [...section.paragraphs, ...(section.highlights ?? [])].map((item) => item[locale])
            : section.type === "learnings"
              ? [...section.paragraphs, ...(section.bullets ?? [])].map((item) => item[locale])
              : section.type === "pillars"
                ? [section.intro?.[locale], ...section.items.map((item) => `${item.title[locale]}: ${item.description[locale]}`)]
                : section.type === "showcase"
                  ? [section.description?.[locale], ...(section.steps ?? []).map((step) => `${step.title[locale]}: ${step.description[locale]}`)]
                  : [section.description?.[locale], ...(section.palette ?? []).map((color) => `${color.name}: ${color.hex}`)];
        return {
          title: `${title} — ${section.heading[locale]}`,
          text: details.filter(Boolean).join(" "),
        };
      }),
    ];
  });

  return [...profile, ...projects].filter((document) => document.text.trim());
}

