import { Show } from "@zaakiyjs/core";
import { computed } from "@zaakiyjs/signals";
import type { ProjectItem } from "../../data/projects";
import { messagesSignal } from "../../i18n/locale";
import { buildLocalizedHref, handleNavClick } from "../../router/app-router";
import { isSafeAssetUrl } from "./SafeImg";

export interface IndexedProject {
  readonly project: ProjectItem;
  readonly index: number;
}

export interface ProjectCardProps {
  readonly entry: () => IndexedProject;
}

export function ProjectCard(props: ProjectCardProps) {
  const projectSig = computed(() => props.entry().project);
  const indexSig = computed(() => props.entry().index);
  const titleSignal = computed(
    () => messagesSignal.value.Works.items[projectSig.value.slug].title
  );
  const categorySignal = computed(
    () => messagesSignal.value.Works.items[projectSig.value.slug].category
  );
  const delayMs = computed(() => (indexSig.value % 2) * 80);
  const backingColor = computed(() => projectSig.value.backingColor ?? "");
  const hasOverlay = computed(() => Boolean(projectSig.value.overlayImage));

  return (
    <div
      data-reveal="true"
      data-reveal-delay={delayMs.value}
      class="kp-project-card"
    >
      <a
        href="/works"
        ref={(el) => {
          if (el) {
            el.setAttribute(
              "href",
              buildLocalizedHref(`/works/${projectSig.value.slug}`)
            );
          }
        }}
        onClick={(e) => handleNavClick(e, `/works/${projectSig.value.slug}`)}
      >
        <div
          class="kp-project-thumb"
          style={{ backgroundColor: backingColor.value }}
        >
          <img
            src="/assets/projects/sobha-cover.jpg"
            ref={(el) => {
              const src = projectSig.value.coverImage;
              if (el && isSafeAssetUrl(src)) el.setAttribute("src", src);
            }}
            alt={titleSignal.value}
            class="kp-project-img kp-project-img--base"
          />
          <Show when={hasOverlay.value}>
            <img
              src="/assets/projects/sobha-cover.jpg"
              ref={(el) => {
                const src = projectSig.value.overlayImage ?? "";
                if (el && isSafeAssetUrl(src)) el.setAttribute("src", src);
              }}
              alt=""
              class="kp-project-img kp-project-img--overlay"
            />
          </Show>
        </div>

        <div class="kp-project-meta">
          <h3 class="kp-project-title">{titleSignal.value}</h3>
          <p class="kp-project-category">{categorySignal.value}</p>
        </div>
      </a>
    </div>
  );
}
