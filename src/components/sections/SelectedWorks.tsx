import { For } from "@zaakiyjs/core";
import { FEATURED_PROJECTS } from "../../data/projects";
import { messagesSignal } from "../../i18n/locale";
import { handleNavClick } from "../../router/app-router";
import { ProjectCard } from "../ui/ProjectCard";
import { ArrowIcon } from "../ui/ArrowIcon";

const INDEXED_FEATURED = FEATURED_PROJECTS.map((project, index) => ({
  project,
  index,
}));

export function SelectedWorks() {
  return (
    <section id="selected-works" class="kp-works-section">
      <div class="kp-divider" />

      <div class="kp-container kp-works-inner">
        <div data-reveal="true" class="kp-section-head">
          <div class="kp-section-head-copy">
            <h2 class="kp-section-title">
              {messagesSignal.value.Home.SelectedWorks.title}
            </h2>
            <p class="kp-section-subtitle">
              {messagesSignal.value.Home.SelectedWorks.subtitle}
            </p>
          </div>

          <a
            href="/works"
            onClick={(e) => handleNavClick(e, "/works")}
            class="kp-see-all"
          >
            <span>{messagesSignal.value.Home.SelectedWorks.seeAll}</span>
            <ArrowIcon variant="dark" />
          </a>
        </div>

        <div class="kp-collage-grid">
          <For each={INDEXED_FEATURED} by={(item) => item.project.slug}>
            {(item) => <ProjectCard entry={() => item} />}
          </For>
        </div>
      </div>

      <div class="kp-divider" />
    </section>
  );
}
