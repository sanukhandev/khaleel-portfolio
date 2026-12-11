import type { ProjectSlug } from "@/data/projects";
import type { CaseStudyData } from "./types";
import { bournHallStudy } from "./bourn-hall";
import { realEstateCommunityAppStudy } from "./real-estate-community-app";
import { dxSymposiumStudy } from "./dx-symposium";
import { nestEPortalStudy } from "./nest-e-portal";
import { etihadPoManagementStudy } from "./etihad-po-management";
import { talentHubStudy } from "./talent-hub";

export const CASE_STUDIES: Record<ProjectSlug, CaseStudyData> = {
  "bourn-hall": bournHallStudy,
  "real-estate-community-app": realEstateCommunityAppStudy,
  "dx-symposium": dxSymposiumStudy,
  "nest-e-portal": nestEPortalStudy,
  "etihad-po-management": etihadPoManagementStudy,
  "talent-hub": talentHubStudy,
};

export function getCaseStudyBySlug(slug: string): CaseStudyData | undefined {
  return CASE_STUDIES[slug as ProjectSlug];
}
