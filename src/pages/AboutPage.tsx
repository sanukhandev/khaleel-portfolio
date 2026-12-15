import { For, Show } from "@zaakiyjs/core";
import { ClientMarquee } from "../components/sections/ClientMarquee";
import { mountZaakiyPicture } from "../lib/zaakiy-images";
import {
  ABOUT_PILLAR_KEYS,
  EXPERIENCE_ITEMS,
  TOOL_ITEMS,
} from "../data/portfolio";
import { messagesSignal } from "../i18n/locale";

const INDEXED_EXPERIENCE = EXPERIENCE_ITEMS.map((exp, idx) => ({
  ...exp,
  idx,
  delayMs: idx * 80,
}));

const INDEXED_PILLARS = ABOUT_PILLAR_KEYS.map((key, idx) => ({
  key,
  delayMs: idx * 80,
}));

export function AboutPage() {
  return (
    <div class="kp-about">
      {/* Intro Split */}
      <section class="kp-editorial">
        <div class="kp-about-split kp-about-split--center">
          <div data-reveal="true" class="kp-about-col-left">
            <h1 class="kp-about-h1">
              <span>{messagesSignal.value.About.headlineStart}</span>
              <span class="kp-text-muted">
                {messagesSignal.value.About.headlineMuted}
              </span>
            </h1>
            <div class="kp-about-bio">
              <p>{messagesSignal.value.About.bioP1}</p>
              <p>{messagesSignal.value.About.bioP2}</p>
            </div>
          </div>

          <div
            data-reveal="true"
            data-reveal-delay={120}
            class="kp-about-portrait"
          >
            <span
              class="kp-pic-host"
              ref={(el) => {
                mountZaakiyPicture(el, "/assets/hero/khaleel-portrait.png", {
                  alt: "Khaleel Rahman",
                  sizes: "(max-width: 1024px) 100vw, 440px",
                  priority: true,
                });
              }}
            />
          </div>
        </div>
      </section>

      <ClientMarquee />

      <div class="kp-divider" />

      {/* Philosophy Split */}
      <section class="kp-editorial">
        <div class="kp-about-split">
          <div data-reveal="true" class="kp-about-phil-left">
            <h2 class="kp-about-h2">
              {messagesSignal.value.About.philosophyTitle}
            </h2>
          </div>
          <div
            data-reveal="true"
            data-reveal-delay={80}
            class="kp-about-body-copy"
          >
            <p>{messagesSignal.value.About.philosophyP1}</p>
            <p>{messagesSignal.value.About.philosophyP2}</p>
          </div>
        </div>
      </section>

      <div class="kp-divider" />

      {/* Career Journey */}
      <section class="kp-editorial">
        <div class="kp-about-split">
          <div data-reveal="true" class="kp-about-col-left">
            <h2 class="kp-about-h2">
              <span>{messagesSignal.value.About.journeyTitleLine1}</span>
              <span>{messagesSignal.value.About.journeyTitleLine2}</span>
            </h2>
          </div>

          <div class="kp-about-right-stack">
            <For each={INDEXED_EXPERIENCE} by={(exp) => exp.key}>
              {(exp) => (
                <div
                  data-reveal="true"
                  data-reveal-delay={exp.delayMs}
                  class={
                    exp.idx !== 0
                      ? "kp-exp-item kp-exp-item--bordered"
                      : "kp-exp-item"
                  }
                >
                  <div class="kp-exp-head">
                    <div class="kp-exp-brand">
                      <div class="kp-exp-logo-box">
                        <Show
                          when={exp.key === "ults"}
                          fallback={
                            <span
                              class="kp-pic-host"
                              ref={(el) => {
                                mountZaakiyPicture(el, exp.logo, {
                                  alt: messagesSignal.value.About.experience[exp.key].company,
                                  sizes: "75px",
                                  priority: false,
                                  imgClass: "kp-exp-logo-img",
                                });
                              }}
                            />
                          }
                        >
                          <div
                            dir="ltr"
                            role="img"
                            aria-label={messagesSignal.value.About.experience[exp.key].company}
                            class="kp-ults-wrap"
                          >
                            <img
                              src="/assets/about/ults-text.svg"
                              alt=""
                              width={35}
                              height={20}
                              class="kp-ults-part kp-ults-text"
                            />
                            <img
                              src="/assets/about/ults-green.svg"
                              alt=""
                              width={13}
                              height={15}
                              class="kp-ults-part kp-ults-green"
                            />
                            <img
                              src="/assets/about/ults-purple.svg"
                              alt=""
                              width={13}
                              height={15}
                              class="kp-ults-part kp-ults-purple"
                            />
                            <img
                              src="/assets/about/ults-orange.svg"
                              alt=""
                              width={13}
                              height={15}
                              class="kp-ults-part kp-ults-orange"
                            />
                            <img
                              src="/assets/about/ults-blue.svg"
                              alt=""
                              width={13}
                              height={15}
                              class="kp-ults-part kp-ults-blue"
                            />
                          </div>
                        </Show>
                      </div>
                      <div>
                        <h3 class="kp-exp-company">
                          {messagesSignal.value.About.experience[exp.key].company}
                        </h3>
                        <p class="kp-exp-role">
                          {messagesSignal.value.About.experience[exp.key].role}
                        </p>
                      </div>
                    </div>
                    <span class="kp-exp-period">
                      {messagesSignal.value.About.experience[exp.key].period}
                    </span>
                  </div>

                  <p class="kp-about-body-copy">
                    {messagesSignal.value.About.experience[exp.key].description}
                  </p>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <div class="kp-divider" />

      {/* What I Bring */}
      <section class="kp-editorial">
        <div class="kp-about-split">
          <div data-reveal="true" class="kp-about-col-left">
            <h2 class="kp-about-h2">
              {messagesSignal.value.About.whatIBringTitle}
            </h2>
          </div>

          <div class="kp-pillars-stack">
            <For each={INDEXED_PILLARS} by={(pillar) => pillar.key}>
              {(pillar) => (
                <div
                  data-reveal="true"
                  data-reveal-delay={pillar.delayMs}
                  class="kp-pillar-card"
                >
                  <p class="kp-about-body-copy">
                    {messagesSignal.value.About.pillars[pillar.key].description}
                  </p>
                  <h3 class="kp-pillar-title">
                    {messagesSignal.value.About.pillars[pillar.key].title}
                  </h3>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <div class="kp-divider" />

      {/* Tools I Use */}
      <section class="kp-editorial">
        <div class="kp-about-split">
          <div data-reveal="true" class="kp-about-col-left">
            <h2 class="kp-about-h2">
              {messagesSignal.value.About.toolsTitle}
            </h2>
          </div>

          <div
            data-reveal="true"
            data-reveal-delay={80}
            class="kp-tools-stack"
          >
            <div class="kp-tools-grid">
              <For each={TOOL_ITEMS} by={(tool) => tool.name}>
                {(tool) => (
                  <div
                    title={tool.name}
                    class={
                      tool.bg ? "kp-tool-tile kp-tool-tile--boxed" : "kp-tool-tile"
                    }
                    style={{ backgroundColor: tool.bg ?? "" }}
                  >
                    <span
                      class="kp-pic-host"
                      ref={(el) => {
                        mountZaakiyPicture(el, tool.src, {
                          alt: tool.name,
                          sizes: "70px",
                          priority: false,
                        });
                      }}
                    />
                  </div>
                )}
              </For>
            </div>

            <p class="kp-about-body-copy">
              {messagesSignal.value.About.toolsDescription}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
