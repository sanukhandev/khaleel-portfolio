import { For, Show } from "@zaakiyjs/core";
import { computed } from "@zaakiyjs/signals";
import type {
  CaseStudyData,
  CaseStudyImage,
  CaseStudySection,
  LocalizedText,
} from "../../data/case-studies/types";
import type { ProjectItem } from "../../data/projects";
import { localeSignal, messagesSignal, type AppLocale } from "../../i18n/locale";
import { buildLocalizedHref, handleNavClick } from "../../router/app-router";
import { ArrowIcon } from "../ui/ArrowIcon";
import { mountZaakiyPicture } from "../../lib/zaakiy-images";

function pick(text: LocalizedText | undefined, locale: AppLocale): string {
  if (!text) return "";
  return text[locale] || text.en;
}

function ImageFrame(props: {
  readonly image: () => CaseStudyImage;
  readonly priority?: boolean;
}) {
  const imgSig = computed(() => props.image());
  const altText = computed(() => pick(imgSig.value.alt, localeSignal.value));
  const captionText = computed(() => pick(imgSig.value.caption, localeSignal.value));
  const isAuto = computed(() => imgSig.value.aspect === "auto");
  const hasCaption = computed(() => Boolean(imgSig.value.caption));
  const bgColor = computed(() => imgSig.value.bgColor ?? "");

  return (
    <figure class="kp-figure">
      <Show
        when={isAuto.value}
        fallback={
          <div
            class={
              imgSig.value.aspect === "tall"
                ? "kp-figure-frame kp-figure-frame--tall"
                : imgSig.value.aspect === "square"
                  ? "kp-figure-frame kp-figure-frame--square"
                  : imgSig.value.aspect === "standard"
                    ? "kp-figure-frame kp-figure-frame--standard"
                    : "kp-figure-frame kp-figure-frame--wide"
            }
            style={{ backgroundColor: bgColor.value }}
          >
            <span
              class="kp-pic-host"
              ref={(el) => {
                mountZaakiyPicture(el, imgSig.value.src, {
                  alt: altText.value,
                  sizes: "(max-width: 1280px) 100vw, 1520px",
                  priority: props.priority ?? false,
                });
              }}
            />
          </div>
        }
      >
        <div
          class="kp-figure-auto"
          style={{ backgroundColor: bgColor.value }}
        >
          <span
            class="kp-pic-host"
            ref={(el) => {
              mountZaakiyPicture(el, imgSig.value.src, {
                alt: altText.value,
                sizes: "(max-width: 1280px) 100vw, 1520px",
                priority: props.priority ?? false,
              });
            }}
          />
        </div>
      </Show>
      <Show when={hasCaption.value}>
        <figcaption class="kp-figcaption">{captionText.value}</figcaption>
      </Show>
    </figure>
  );
}

interface SectionEntry {
  readonly id: string;
  readonly section: CaseStudySection;
  readonly accentColor: string;
}

function CaseStudySectionBlock(props: { readonly entry: () => SectionEntry }) {
  const sec = props.entry().section;
  const accentColor = props.entry().accentColor;

  if (sec.type === "text-block") {
    const eyebrowText = computed(() => pick(sec.eyebrow, localeSignal.value));
    const headingText = computed(() => pick(sec.heading, localeSignal.value));
    const paragraphs = sec.paragraphs.map((p, idx) => ({ id: idx, p }));
    const highlights = (sec.highlights ?? []).map((h, idx) => ({ id: idx, h }));
    const secImage = sec.image;

    return (
      <section class="kp-editorial kp-case-sec">
        <div class="kp-case-narrow kp-case-sec-stack">
          <div data-reveal="true" class="kp-case-head">
            <Show when={Boolean(sec.eyebrow)}>
              <span class="kp-case-eyebrow">{eyebrowText.value}</span>
            </Show>
            <h2 class="kp-case-h2">{headingText.value}</h2>
          </div>

          <div
            data-reveal="true"
            data-reveal-delay={60}
            class="kp-case-paragraphs"
          >
            <For each={paragraphs} by={(item) => item.id}>
              {(item) => <p>{item.p[localeSignal.value]}</p>}
            </For>
          </div>

          <Show when={highlights.length > 0}>
            <div
              data-reveal="true"
              data-reveal-delay={100}
              class="kp-case-highlights"
            >
              <For each={highlights} by={(item) => item.id}>
                {(item) => (
                  <div class="kp-case-highlight-card">
                    {item.h[localeSignal.value]}
                  </div>
                )}
              </For>
            </div>
          </Show>

          <Show when={Boolean(secImage)}>
            <div data-reveal="true" data-reveal-delay={120}>
              {secImage && <ImageFrame image={() => secImage} />}
            </div>
          </Show>
        </div>
      </section>
    );
  }

  if (sec.type === "pillars") {
    const headingText = computed(() => pick(sec.heading, localeSignal.value));
    const introText = computed(() => pick(sec.intro, localeSignal.value));
    const items = sec.items.map((item, idx) => ({
      id: idx,
      num: `0${idx + 1}`,
      delayMs: idx * 80,
      item,
    }));

    return (
      <section class="kp-editorial kp-case-sec">
        <div class="kp-case-narrow kp-case-sec-stack kp-case-sec-stack--lg">
          <div data-reveal="true" class="kp-case-head">
            <h2 class="kp-case-h2">{headingText.value}</h2>
            <Show when={Boolean(sec.intro)}>
              <p class="kp-case-paragraphs">{introText.value}</p>
            </Show>
          </div>

          <div class="kp-case-grid-3">
            <For each={items} by={(entry) => entry.id}>
              {(entry) => (
                <div
                  data-reveal="true"
                  data-reveal-delay={entry.delayMs}
                  class="kp-case-pillar"
                >
                  <Show
                    when={Boolean(entry.item.icon)}
                    fallback={
                      <span
                        class="kp-service-num"
                        style={{ color: accentColor }}
                      >
                        {entry.num}
                      </span>
                    }
                  >
                    <span
                      class="kp-pic-host"
                      ref={(el) => {
                        const src = entry.item.icon ?? "";
                        if (src) {
                          mountZaakiyPicture(el, src, {
                            alt: "",
                            sizes: "44px",
                            priority: false,
                            width: 44,
                            height: 44,
                          });
                        }
                      }}
                    />
                  </Show>
                  <div class="kp-case-head">
                    <h3 class="kp-project-title">
                      {entry.item.title[localeSignal.value]}
                    </h3>
                    <p class="kp-service-desc">
                      {entry.item.description[localeSignal.value]}
                    </p>
                  </div>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>
    );
  }

  if (sec.type === "showcase") {
    const headingText = computed(() => pick(sec.heading, localeSignal.value));
    const descText = computed(() => pick(sec.description, localeSignal.value));
    const steps = (sec.steps ?? []).map((step, idx) => ({
      id: idx,
      num: step.number || `0${idx + 1}`,
      delayMs: idx * 60,
      step,
    }));
    const images = sec.images.map((img, idx) => ({
      id: idx,
      delayMs: (idx % 2) * 80,
      img,
    }));

    return (
      <section class="kp-editorial kp-case-sec">
        <div class="kp-case-wide kp-case-sec-stack kp-case-sec-stack--lg">
          <div data-reveal="true" class="kp-case-narrow kp-case-head">
            <h2 class="kp-case-h2">{headingText.value}</h2>
            <Show when={Boolean(sec.description)}>
              <p class="kp-case-paragraphs">{descText.value}</p>
            </Show>
          </div>

          <Show when={steps.length > 0}>
            <div class="kp-case-narrow kp-case-grid-3">
              <For each={steps} by={(entry) => entry.id}>
                {(entry) => (
                  <div
                    data-reveal="true"
                    data-reveal-delay={entry.delayMs}
                    class="kp-case-step"
                  >
                    <span class="kp-case-eyebrow">{entry.num}</span>
                    <h3 class="kp-project-title">
                      {entry.step.title[localeSignal.value]}
                    </h3>
                    <p class="kp-service-desc">
                      {entry.step.description[localeSignal.value]}
                    </p>
                  </div>
                )}
              </For>
            </div>
          </Show>

          <div
            class={
              sec.columns === 2
                ? "kp-case-images kp-case-images--2"
                : "kp-case-images"
            }
          >
            <For each={images} by={(entry) => entry.id}>
              {(entry) => (
                <div data-reveal="true" data-reveal-delay={entry.delayMs}>
                  <ImageFrame image={() => entry.img} />
                </div>
              )}
            </For>
          </div>
        </div>
      </section>
    );
  }

  if (sec.type === "visual-language") {
    const headingText = computed(() => pick(sec.heading, localeSignal.value));
    const descText = computed(() => pick(sec.description, localeSignal.value));
    const videoLabel = computed(() =>
      pick(sec.videoPlaceholderLabel, localeSignal.value)
    );
    const palette = sec.palette ?? [];
    const images = sec.images.map((img, idx) => ({
      id: idx,
      delayMs: idx * 80,
      img,
    }));

    return (
      <section class="kp-editorial kp-case-sec">
        <div class="kp-case-wide kp-case-sec-stack kp-case-sec-stack--lg">
          <div data-reveal="true" class="kp-case-narrow kp-case-head">
            <h2 class="kp-case-h2">{headingText.value}</h2>
            <Show when={Boolean(sec.description)}>
              <p class="kp-case-paragraphs">{descText.value}</p>
            </Show>
          </div>

          <Show when={palette.length > 0}>
            <div data-reveal="true" class="kp-case-narrow kp-palette-grid">
              <For each={palette} by={(swatch) => swatch.hex}>
                {(swatch) => (
                  <div class="kp-swatch">
                    <div
                      class="kp-swatch-color"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div class="kp-swatch-info">
                      <span>{swatch.name}</span>
                      <span class="kp-swatch-hex">{swatch.hex}</span>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </Show>

          <Show when={images.length > 0}>
            <div class="kp-case-images">
              <For each={images} by={(entry) => entry.id}>
                {(entry) => (
                  <div data-reveal="true" data-reveal-delay={entry.delayMs}>
                    <ImageFrame image={() => entry.img} />
                  </div>
                )}
              </For>
            </div>
          </Show>

          <Show when={Boolean(sec.videoPlaceholderLabel)}>
            <div data-reveal="true" class="kp-case-narrow kp-video-placeholder">
              <span>{videoLabel.value}</span>
            </div>
          </Show>
        </div>
      </section>
    );
  }

  // learnings
  const headingText = computed(() => pick(sec.heading, localeSignal.value));
  const paragraphs = sec.paragraphs.map((p, idx) => ({ id: idx, p }));
  const bullets = (sec.bullets ?? []).map((b, idx) => ({ id: idx, b }));

  return (
    <section class="kp-editorial kp-case-sec">
      <div class="kp-case-narrow kp-case-sec-stack">
        <div data-reveal="true">
          <h2 class="kp-case-h2">{headingText.value}</h2>
        </div>
        <div
          data-reveal="true"
          data-reveal-delay={60}
          class="kp-case-paragraphs"
        >
          <For each={paragraphs} by={(item) => item.id}>
            {(item) => <p>{item.p[localeSignal.value]}</p>}
          </For>
        </div>
        <Show when={bullets.length > 0}>
          <ul class="kp-bullets">
            <For each={bullets} by={(item) => item.id}>
              {(item) => (
                <li class="kp-bullet-item">
                  <span
                    class="kp-bullet-dot"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span>{item.b[localeSignal.value]}</span>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </div>
    </section>
  );
}

export interface CaseStudyEntry {
  readonly slug: string;
  readonly study: CaseStudyData;
  readonly nextProject: ProjectItem;
}

export interface CaseStudyRendererProps {
  readonly entry: () => CaseStudyEntry;
}

export function CaseStudyRenderer(props: CaseStudyRendererProps) {
  const study = props.entry().study;
  const nextProject = props.entry().nextProject;

  const heroHeading = computed(() =>
    pick(study.heroHeading, localeSignal.value)
  );
  const heroSubtitle = computed(() =>
    pick(study.heroSubtitle, localeSignal.value)
  );
  const overview = computed(() => pick(study.overview, localeSignal.value));
  const liveText = computed(
    () =>
      pick(study.liveLabel, localeSignal.value) ||
      messagesSignal.value.CaseStudy.viewLive
  );
  const nextProjectTitle = computed(
    () => messagesSignal.value.Works.items[nextProject.slug].title
  );

  const metadataRows = study.metadata.map((row, idx) => ({ id: idx, row }));
  const indexedSections: SectionEntry[] = study.sections.map((section, idx) => ({
    id: `${study.slug}-${idx}`,
    section,
    accentColor: study.accentColor,
  }));
  const nextPath = `/works/${nextProject.slug}`;

  return (
    <article class="kp-case">
      {/* 1. Hero Header + Full Cover */}
      <section class="kp-editorial kp-case-hero">
        <div data-reveal="true" class="kp-case-head">
          <a
            href="/works"
            onClick={(e) => handleNavClick(e, "/works")}
            class="kp-back-link"
          >
            <ArrowIcon variant="dark" direction="backward" size="sm" />
            <span>{messagesSignal.value.CaseStudy.backToWorks}</span>
          </a>

          <h1 class="kp-about-h1">{heroHeading.value}</h1>
          <p class="kp-case-subtitle">{heroSubtitle.value}</p>
        </div>

        <div
          data-reveal="true"
          data-reveal-delay={100}
          class="kp-case-cover"
          style={{ backgroundColor: study.heroBackingColor ?? "" }}
        >
          <span
            class="kp-pic-host"
            ref={(el) => {
              mountZaakiyPicture(el, study.heroImage, {
                alt: heroHeading.value,
                sizes: "(max-width: 1520px) 100vw, 1520px",
                priority: true,
              });
            }}
          />
        </div>
      </section>

      {/* 2. Overview & Metadata Table */}
      <section class="kp-editorial">
        <div class="kp-case-narrow kp-case-overview-split">
          <div data-reveal="true" class="kp-case-overview-left">
            <p class="kp-case-overview-lead">{overview.value}</p>
            <Show
              when={Boolean(study.liveUrl)}
              fallback={
                <span class="kp-live-btn">
                  <span>{liveText.value}</span>
                  <ArrowIcon variant="dark" />
                </span>
              }
            >
              <a
                href="https://example.com"
                ref={(el) => {
                  const url = study.liveUrl;
                  if (el && url && url.startsWith("https://")) {
                    el.setAttribute("href", url);
                  }
                }}
                target="_blank"
                rel="noopener noreferrer"
                class="kp-live-btn kp-live-btn--link"
              >
                <span>{liveText.value}</span>
                <ArrowIcon variant="dark" />
              </a>
            </Show>
          </div>

          <div
            data-reveal="true"
            data-reveal-delay={80}
            class="kp-meta-table"
          >
            <For each={metadataRows} by={(entry) => entry.id}>
              {(entry) => (
                <div class="kp-meta-row">
                  <span class="kp-meta-label">
                    {entry.row.label[localeSignal.value]}
                  </span>
                  <span class="kp-meta-value">
                    {entry.row.value[localeSignal.value]}
                  </span>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* 3. Modular Editorial Sections */}
      <For each={indexedSections} by={(entry) => entry.id}>
        {(entry) => <CaseStudySectionBlock entry={() => entry} />}
      </For>

      {/* 4. Next Project Banner */}
      <section class="kp-editorial kp-next-project">
        <a
          href="/works"
          ref={(el) => {
            if (el) el.setAttribute("href", buildLocalizedHref(nextPath));
          }}
          onClick={(e) => handleNavClick(e, nextPath)}
          class="kp-next-link"
        >
          <div class="kp-case-head">
            <span class="kp-next-label">
              {messagesSignal.value.CaseStudy.nextProject}
            </span>
            <h2 class="kp-next-title">{nextProjectTitle.value}</h2>
          </div>
          <ArrowIcon variant="dark" size="lg" />
        </a>
      </section>
    </article>
  );
}
