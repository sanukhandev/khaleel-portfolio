import { Show } from "@zaakiyjs/core";
import { computed } from "@zaakiyjs/signals";
import type { ProjectItem } from "../../data/projects";
import { messagesSignal } from "../../i18n/locale";
import { buildLocalizedHref, handleNavClick } from "../../router/app-router";
import { mountZaakiyPicture } from "../../lib/zaakiy-images";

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
  const overviewSignal = computed(
    () => messagesSignal.value.Works.items[projectSig.value.slug].overview
  );
  const clientSignal = computed(
    () => messagesSignal.value.Works.items[projectSig.value.slug].client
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
          <span
            class="kp-pic-host"
            ref={(el) => {
              mountZaakiyPicture(el, projectSig.value.coverImage, {
                alt: titleSignal.value,
                sizes: "(max-width: 768px) 100vw, 50vw",
                priority: false,
                imgClass: "kp-project-img kp-project-img--base",
              });
            }}
          />
          <Show when={hasOverlay.value}>
            <span
              class="kp-pic-host"
              ref={(el) => {
                const overlay = projectSig.value.overlayImage;
                if (overlay) {
                  mountZaakiyPicture(el, overlay, {
                    alt: "",
                    sizes: "(max-width: 768px) 100vw, 50vw",
                    priority: false,
                    imgClass: "kp-project-img kp-project-img--overlay",
                  });
                }
              }}
            />
          </Show>
        </div>

        <div class="kp-project-meta">
          <div class="kp-project-meta-top">
            <h3 class="kp-project-title">{titleSignal.value}</h3>
            <span class="kp-project-client">{clientSignal.value}</span>
          </div>
          <p class="kp-project-category">{categorySignal.value}</p>
          <p class="kp-project-overview">{overviewSignal.value}</p>
        </div>
      </a>
    </div>
  );
}
