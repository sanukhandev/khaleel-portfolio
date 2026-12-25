import { For } from "@zaakiyjs/core";
import { PROJECTS } from "../data/projects";
import { messagesSignal } from "../i18n/locale";
import { ProjectCard } from "../components/ui/ProjectCard";

const INDEXED_PROJECTS = PROJECTS.map((project, index) => ({
  project,
  index,
}));

export function WorksPage() {
  return (
    <div class="kp-works-page">
      <div class="kp-divider" />

      <div class="kp-container kp-works-page-inner">
        <div data-reveal="true" class="kp-works-page-head">
          <h1 class="kp-section-title">
            {messagesSignal.value.Works.title}
          </h1>
          <p class="kp-section-subtitle">
            {messagesSignal.value.Works.subtitle}
          </p>
        </div>

        <div class="kp-projects-grid">
          <For each={INDEXED_PROJECTS} by={(item) => item.project.slug}>
            {(item) => <ProjectCard entry={() => item} />}
          </For>
        </div>
      </div>
    </div>
  );
}
