import { For } from "@zaakiyjs/core";
import { computed } from "@zaakiyjs/signals";
import { getNextProject, getProjectBySlug } from "../data/projects";
import { getCaseStudyBySlug } from "../data/case-studies";
import { routeSlugSignal } from "../router/app-router";
import { CaseStudyRenderer } from "../components/case-study/CaseStudyRenderer";

export function CaseStudyPage() {
  const activeStudies = computed(() => {
    const slug = routeSlugSignal.value;
    const project = getProjectBySlug(slug);
    const study = getCaseStudyBySlug(slug);
    if (!project || !study) return [];
    const nextProject = getNextProject(project.slug);
    return [{ slug: project.slug, study, nextProject }];
  });

  return (
    <div>
      <For each={activeStudies.value} by={(entry) => entry.slug}>
        {(entry) => <CaseStudyRenderer entry={() => entry} />}
      </For>
    </div>
  );
}
