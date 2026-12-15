import { For, onMount, Show } from "@zaakiyjs/core";
import { computed, signal } from "@zaakiyjs/signals";
import { animateElement } from "@zaakiyjs/motion";
import { messagesSignal } from "../../i18n/locale";
import { buildLocalizedHref, handleNavClick } from "../../router/app-router";
import { EASE_BLOSSOM, EASE_EDITORIAL, prefersReducedMotion } from "../../lib/motion";
import { mountZaakiyPicture } from "../../lib/zaakiy-images";

interface ClipBox {
  collapsed: string;
  expanded: string;
  cardLeft: number;
  cardTop: number;
  cardWidth: number;
  cardHeight: number;
}

interface WordItem {
  readonly id: string;
  readonly word: string;
  readonly delayMs: number;
}

function splitWords(
  text: string,
  prefix: string,
  delayStartMs: number,
  staggerMs: number
): WordItem[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  return trimmed.split(/\s+/).map((word, idx) => ({
    id: `${prefix}-${idx}-${word}`,
    word,
    delayMs: Math.round(delayStartMs + idx * staggerMs),
  }));
}

export function HeroSection() {
  const avatarExpanded = signal(false);
  const clipBox = signal<ClipBox | null>(null);

  let sectionEl: HTMLElement | null = null;
  let avatarSlotEl: HTMLDivElement | null = null;
  let highlighterEl: HTMLSpanElement | null = null;
  let scrollIndicatorEl: HTMLAnchorElement | null = null;
  const cardEls: Record<string, HTMLDivElement | null> = {};

  const greetingWords = computed(() =>
    splitWords(messagesSignal.value.Home.Hero.greeting, "g", 40, 60)
  );
  const startWords = computed(() =>
    splitWords(messagesSignal.value.Home.Hero.statementStart, "s", 250, 40)
  );
  const highlightWords = computed(() => {
    const startCount = startWords.value.length;
    const baseDelay = 250 + startCount * 40;
    return splitWords(
      messagesSignal.value.Home.Hero.statementHighlight,
      "h",
      baseDelay,
      40
    );
  });
  const endWords = computed(() => {
    const startCount = startWords.value.length;
    const hlCount = highlightWords.value.length;
    const baseDelay = 250 + (startCount + hlCount) * 40;
    return splitWords(
      messagesSignal.value.Home.Hero.statementEnd,
      "e",
      baseDelay,
      40
    );
  });

  const hasStartText = computed(() => startWords.value.length > 0);
  const hasEndText = computed(() => endWords.value.length > 0);

  const measureClipBox = () => {
    if (!sectionEl || !avatarSlotEl) return;

    const sRect = sectionEl.getBoundingClientRect();
    const aRect = avatarSlotEl.getBoundingClientRect();

    const slotTop = Math.max(0, aRect.top - sRect.top);
    const slotLeft = Math.max(0, aRect.left - sRect.left);
    const slotRight = Math.max(0, sRect.right - aRect.right);
    const slotBottom = Math.max(0, sRect.bottom - aRect.bottom);

    const cardW = Math.min(280, sRect.width * 0.72);
    const cardH = Math.min(340, sRect.height - 32);
    const centerX = slotLeft + aRect.width / 2;
    const centerY = slotTop + aRect.height / 2;

    const expLeft = Math.max(
      16,
      Math.min(sRect.width - cardW - 16, centerX - cardW / 2)
    );
    const expTop = Math.max(
      16,
      Math.min(sRect.height - cardH - 16, centerY - cardH / 2)
    );
    const expRight = Math.max(16, sRect.width - (expLeft + cardW));
    const expBottom = Math.max(16, sRect.height - (expTop + cardH));

    clipBox.value = {
      collapsed: `inset(${slotTop}px ${slotRight}px ${slotBottom}px ${slotLeft}px round 17.6px)`,
      expanded: `inset(${expTop}px ${expRight}px ${expBottom}px ${expLeft}px round 22px)`,
      cardLeft: expLeft,
      cardTop: expTop,
      cardWidth: cardW,
      cardHeight: cardH,
    };
  };

  onMount(() => {
    measureClipBox();
    window.addEventListener("resize", measureClipBox);

    if (!prefersReducedMotion()) {
      if (avatarSlotEl) {
        animateElement(avatarSlotEl, {
          keyframes: [
            { opacity: 0, transform: "scale(0.94)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          duration: 600,
          delay: 200,
          easing: EASE_EDITORIAL,
          fill: "both",
          reducedMotion: "respect",
        });
      }

      if (highlighterEl) {
        const hlDelay = 250 + startWords.value.length * 40 + 80;
        animateElement(highlighterEl, {
          keyframes: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          duration: 720,
          delay: hlDelay,
          easing: EASE_EDITORIAL,
          fill: "both",
          reducedMotion: "respect",
        });
      }

      if (sectionEl) {
        const wordEls = sectionEl.querySelectorAll<HTMLElement>("[data-hero-word]");
        wordEls.forEach((el) => {
          const delayMs = Number(el.dataset.heroDelay ?? "0") || 0;
          animateElement(el, {
            keyframes: [
              { opacity: 0, transform: "translateY(100%)" },
              { opacity: 1, transform: "translateY(0%)" },
            ],
            duration: 600,
            delay: delayMs,
            easing: EASE_EDITORIAL,
            fill: "both",
            reducedMotion: "respect",
          });
        });
      }

      const cardConfigs = [
        { id: "dx", from: "translate(180px, 120px) rotate(0deg) scale(0.74)", to: "translate(0px, 0px) rotate(-9deg) scale(1)", delay: 460 },
        { id: "etihad", from: "translate(95px, 105px) rotate(0deg) scale(0.8)", to: "translate(0px, 0px) rotate(-6deg) scale(1)", delay: 340 },
        { id: "sobha", from: "translate(0px, 90px) rotate(0deg) scale(0.84)", to: "translate(0px, 0px) rotate(0deg) scale(1)", delay: 220 },
        { id: "talent", from: "translate(-95px, 105px) rotate(0deg) scale(0.8)", to: "translate(0px, 0px) rotate(6deg) scale(1)", delay: 340 },
        { id: "nest", from: "translate(-180px, 120px) rotate(0deg) scale(0.74)", to: "translate(0px, 0px) rotate(9deg) scale(1)", delay: 460 },
      ];

      for (const cfg of cardConfigs) {
        const el = cardEls[cfg.id];
        if (!el) continue;
        animateElement(el, {
          keyframes: [
            { opacity: 0, transform: cfg.from },
            { opacity: 1, transform: cfg.to },
          ],
          duration: 950,
          delay: cfg.delay,
          easing: EASE_BLOSSOM,
          fill: "backwards",
          reducedMotion: "respect",
        });
      }

      if (scrollIndicatorEl) {
        animateElement(scrollIndicatorEl, {
          keyframes: [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          duration: 650,
          delay: 720,
          easing: EASE_EDITORIAL,
          fill: "both",
          reducedMotion: "respect",
        });
      }
    }

    return () => {
      window.removeEventListener("resize", measureClipBox);
    };
  });

  const handleAvatarEnter = () => {
    measureClipBox();
    avatarExpanded.value = true;
  };

  const handleAvatarLeave = () => {
    avatarExpanded.value = false;
  };

  const overlayClipPath = computed(() => {
    const box = clipBox.value;
    if (!box) return "inset(0px)";
    return avatarExpanded.value ? box.expanded : box.collapsed;
  });

  const overlayOpacity = computed(() => (avatarExpanded.value ? "1" : "0"));
  const frameLeft = computed(() => (clipBox.value ? `${clipBox.value.cardLeft}px` : "0px"));
  const frameTop = computed(() => (clipBox.value ? `${clipBox.value.cardTop}px` : "0px"));
  const frameWidth = computed(() => (clipBox.value ? `${clipBox.value.cardWidth}px` : "0px"));
  const frameHeight = computed(() => (clipBox.value ? `${clipBox.value.cardHeight}px` : "0px"));
  const overlayImgTransform = computed(() => (avatarExpanded.value ? "scale(1)" : "scale(1.08)"));

  return (
    <section
      ref={(el) => {
        sectionEl = el;
      }}
      class="kp-hero"
    >
      <div class="kp-container kp-hero-inner">
        <div class="kp-hero-copy">
          <div class="kp-hero-title-row">
            <h1 class="kp-hero-h1">
              <For each={greetingWords.value} by={(item) => item.id}>
                {(item) => (
                  <span class="kp-word-mask">
                    <span
                      data-hero-word="true"
                      data-hero-delay={item.delayMs}
                      class="kp-word-inner"
                    >
                      {item.word}
                    </span>
                  </span>
                )}
              </For>
            </h1>

            <div
              ref={(el) => {
                avatarSlotEl = el;
              }}
              onMouseEnter={handleAvatarEnter}
              onMouseLeave={handleAvatarLeave}
              class="kp-hero-avatar"
            >
              <span
                class="kp-pic-host"
                ref={(el) => {
                  mountZaakiyPicture(el, "/assets/hero/khaleel-portrait.png", {
                    alt: messagesSignal.value.Home.Hero.portraitAlt,
                    sizes: "96px",
                    priority: true,
                  });
                }}
              />
            </div>
          </div>

          <p class="kp-hero-statement">
            <Show when={hasStartText.value}>
              <span class="kp-hero-gap">
                <For each={startWords.value} by={(item) => item.id}>
                  {(item) => (
                    <span class="kp-word-mask">
                      <span
                        data-hero-word="true"
                        data-hero-delay={item.delayMs}
                        class="kp-word-inner"
                      >
                        {item.word}
                      </span>
                    </span>
                  )}
                </For>
              </span>
            </Show>

            <span class="kp-hero-badge">
              <span
                ref={(el) => {
                  highlighterEl = el;
                }}
                aria-hidden="true"
                class="kp-hero-badge-bg"
              />
              <span class="kp-hero-badge-text">
                <For each={highlightWords.value} by={(item) => item.id}>
                  {(item) => (
                    <span class="kp-word-mask">
                      <span
                        data-hero-word="true"
                        data-hero-delay={item.delayMs}
                        class="kp-word-inner"
                      >
                        {item.word}
                      </span>
                    </span>
                  )}
                </For>
              </span>
            </span>

            <Show when={hasEndText.value}>
              <For each={endWords.value} by={(item) => item.id}>
                {(item) => (
                  <span class="kp-word-mask">
                    <span
                      data-hero-word="true"
                      data-hero-delay={item.delayMs}
                      class="kp-word-inner"
                    >
                      {item.word}
                    </span>
                  </span>
                )}
              </For>
            </Show>
          </p>
        </div>

        {/* 5 Individual Figma Project Cards — Bottom-Up Flower Blossom Fan */}
        <div dir="ltr" class="kp-hero-fan-wrap">
          <div class="kp-hero-fan">
            <div
              ref={(el) => {
                cardEls.dx = el;
              }}
              class="kp-hero-card kp-hero-card--dx"
            >
              <a
                href="/works/dx-symposium"
                ref={(el) => {
                  if (el) el.setAttribute("href", buildLocalizedHref("/works/dx-symposium"));
                }}
                onClick={(e) => handleNavClick(e, "/works/dx-symposium")}
                aria-label="DX Symposium"
                class="kp-hero-card-link"
              >
                <span
                  class="kp-pic-host"
                  ref={(el) => {
                    mountZaakiyPicture(el, "/assets/hero/cards/hero-dx.png", {
                      alt: "DX Symposium",
                      sizes: "(max-width: 1236px) 26vw, 320px",
                      priority: true,
                    });
                  }}
                />
              </a>
            </div>

            <div
              ref={(el) => {
                cardEls.etihad = el;
              }}
              class="kp-hero-card kp-hero-card--etihad"
            >
              <a
                href="/works/etihad-po-management"
                ref={(el) => {
                  if (el) el.setAttribute("href", buildLocalizedHref("/works/etihad-po-management"));
                }}
                onClick={(e) => handleNavClick(e, "/works/etihad-po-management")}
                aria-label="Etihad PO Management"
                class="kp-hero-card-link"
              >
                <span
                  class="kp-pic-host"
                  ref={(el) => {
                    mountZaakiyPicture(el, "/assets/hero/cards/hero-etihad.png", {
                      alt: "Etihad PO Management",
                      sizes: "(max-width: 1236px) 26vw, 320px",
                      priority: true,
                    });
                  }}
                />
              </a>
            </div>

            <div
              ref={(el) => {
                cardEls.sobha = el;
              }}
              class="kp-hero-card kp-hero-card--sobha"
            >
              <a
                href="/works/real-estate-community-app"
                ref={(el) => {
                  if (el) el.setAttribute("href", buildLocalizedHref("/works/real-estate-community-app"));
                }}
                onClick={(e) => handleNavClick(e, "/works/real-estate-community-app")}
                aria-label="Sobha Realty Community App"
                class="kp-hero-card-link"
              >
                <span
                  class="kp-pic-host"
                  ref={(el) => {
                    mountZaakiyPicture(el, "/assets/hero/cards/hero-sobha.jpg", {
                      alt: "Sobha Realty Community App",
                      sizes: "(max-width: 1236px) 26vw, 320px",
                      priority: true,
                    });
                  }}
                />
              </a>
            </div>

            <div
              ref={(el) => {
                cardEls.talent = el;
              }}
              class="kp-hero-card kp-hero-card--talent"
            >
              <a
                href="/works/talent-hub"
                ref={(el) => {
                  if (el) el.setAttribute("href", buildLocalizedHref("/works/talent-hub"));
                }}
                onClick={(e) => handleNavClick(e, "/works/talent-hub")}
                aria-label="Talent Hub"
                class="kp-hero-card-link"
              >
                <span
                  class="kp-pic-host"
                  ref={(el) => {
                    mountZaakiyPicture(el, "/assets/hero/cards/hero-talent.png", {
                      alt: "Talent Hub",
                      sizes: "(max-width: 1236px) 26vw, 320px",
                      priority: true,
                    });
                  }}
                />
              </a>
            </div>

            <div
              ref={(el) => {
                cardEls.nest = el;
              }}
              class="kp-hero-card kp-hero-card--nest"
            >
              <a
                href="/works/nest-e-portal"
                ref={(el) => {
                  if (el) el.setAttribute("href", buildLocalizedHref("/works/nest-e-portal"));
                }}
                onClick={(e) => handleNavClick(e, "/works/nest-e-portal")}
                aria-label="Arada Nest E-Portal"
                class="kp-hero-card-link"
              >
                <span
                  class="kp-pic-host"
                  ref={(el) => {
                    mountZaakiyPicture(el, "/assets/hero/cards/hero-nest.png", {
                      alt: "Arada Nest E-Portal",
                      sizes: "(max-width: 1236px) 26vw, 320px",
                      priority: true,
                    });
                  }}
                />
              </a>
            </div>
          </div>
        </div>

        {/* Exact Figma Mouse Scroll Indicator (Node 115:62) */}
        <a
          ref={(el) => {
            scrollIndicatorEl = el;
          }}
          href="#selected-works"
          aria-label={messagesSignal.value.Home.Hero.scrollDown}
          class="kp-scroll-link"
        >
          <div class="kp-scroll-box">
            <img
              src="/assets/icons/scroll-mouse-body.svg"
              alt=""
              aria-hidden="true"
              class="kp-scroll-body"
            />
            <img
              src="/assets/icons/scroll-mouse-wheel.svg"
              alt=""
              aria-hidden="true"
              class="kp-scroll-wheel"
            />
            <img
              src="/assets/icons/scroll-chevron.svg"
              alt=""
              aria-hidden="true"
              class="kp-scroll-chev-1"
            />
            <img
              src="/assets/icons/scroll-chevron.svg"
              alt=""
              aria-hidden="true"
              class="kp-scroll-chev-2"
            />
          </div>
        </a>
      </div>

      {/* Clipped Enlarged Portrait Card + White-Outline Text Clone */}
      <Show when={clipBox.value !== null}>
        <div
          aria-hidden="true"
          style={{
            clipPath: overlayClipPath.value,
            opacity: overlayOpacity.value,
            transition: `clip-path 650ms ${EASE_EDITORIAL}, opacity 650ms ${EASE_EDITORIAL}`,
          }}
          class="kp-hero-overlay"
        >
          <div
            style={{
              left: frameLeft.value,
              top: frameTop.value,
              width: frameWidth.value,
              height: frameHeight.value,
            }}
            class="kp-hero-overlay-frame"
          >
            <div
              style={{
                transform: overlayImgTransform.value,
                transition: `transform 750ms ${EASE_EDITORIAL}`,
              }}
              class="kp-hero-overlay-imgwrap"
            >
              <span
                class="kp-pic-host"
                ref={(el) => {
                  mountZaakiyPicture(el, "/assets/hero/khaleel-portrait.png", {
                    alt: "",
                    sizes: "280px",
                    priority: false,
                  });
                }}
              />
            </div>
          </div>

          <div class="kp-container kp-hero-overlay-copy">
            <div class="kp-hero-copy">
              <div class="kp-hero-title-row">
                <div class="kp-hero-h1 kp-outline-h1">
                  <For each={greetingWords.value} by={(item) => item.id}>
                    {(item) => (
                      <span class="kp-word-mask">
                        <span class="kp-word-inner">{item.word}</span>
                      </span>
                    )}
                  </For>
                </div>
                <div class="kp-hero-avatar" />
              </div>

              <div class="kp-hero-statement kp-outline-stmt">
                <Show when={hasStartText.value}>
                  <span class="kp-hero-gap">
                    <For each={startWords.value} by={(item) => item.id}>
                      {(item) => (
                        <span class="kp-word-mask">
                          <span class="kp-word-inner">{item.word}</span>
                        </span>
                      )}
                    </For>
                  </span>
                </Show>
                <span class="kp-hero-badge">
                  <For each={highlightWords.value} by={(item) => item.id}>
                    {(item) => (
                      <span class="kp-word-mask">
                        <span class="kp-word-inner">{item.word}</span>
                      </span>
                    )}
                  </For>
                </span>
                <Show when={hasEndText.value}>
                  <For each={endWords.value} by={(item) => item.id}>
                    {(item) => (
                      <span class="kp-word-mask">
                        <span class="kp-word-inner">{item.word}</span>
                      </span>
                    )}
                  </For>
                </Show>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </section>
  );
}
