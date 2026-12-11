import type { ProjectSlug } from "@/data/projects";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface CaseStudyMetaRow {
  label: LocalizedText;
  value: LocalizedText;
}

export interface CaseStudyPillar {
  title: LocalizedText;
  description: LocalizedText;
  icon?: string;
}

export interface CaseStudyStep {
  number?: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface CaseStudyImage {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  aspect?: "wide" | "standard" | "tall" | "square" | "auto";
  bgColor?: string;
}

export type CaseStudySection =
  | {
      type: "text-block";
      eyebrow?: LocalizedText;
      heading: LocalizedText;
      paragraphs: LocalizedText[];
      highlights?: LocalizedText[];
      image?: CaseStudyImage;
    }
  | {
      type: "pillars";
      heading: LocalizedText;
      intro?: LocalizedText;
      items: CaseStudyPillar[];
    }
  | {
      type: "showcase";
      heading: LocalizedText;
      description?: LocalizedText;
      steps?: CaseStudyStep[];
      images: CaseStudyImage[];
      columns?: 1 | 2;
    }
  | {
      type: "visual-language";
      heading: LocalizedText;
      description?: LocalizedText;
      images: CaseStudyImage[];
      palette?: { name: string; hex: string }[];
      videoPlaceholderLabel?: LocalizedText;
    }
  | {
      type: "learnings";
      heading: LocalizedText;
      paragraphs: LocalizedText[];
      bullets?: LocalizedText[];
    };

export interface CaseStudyData {
  slug: ProjectSlug;
  figmaNodeId: string;
  accentColor: string;
  heroHeading: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage: string;
  heroBackingColor?: string;
  overview: LocalizedText;
  liveUrl?: string;
  liveLabel?: LocalizedText;
  metadata: CaseStudyMetaRow[];
  sections: CaseStudySection[];
}
