import { onMount, ownEffect, Show } from "@zaakiyjs/core";
import { computed, effect, signal } from "@zaakiyjs/signals";
import { animateElement } from "@zaakiyjs/motion";
import { localeSignal, messagesSignal } from "../../i18n/locale";
import { buildLocalizedHref, handleNavClick } from "../../router/app-router";
import { EASE_EDITORIAL, prefersReducedMotion } from "../../lib/motion";
import { mountZaakiyPicture } from "../../lib/zaakiy-images";

interface ClipBox {
  collapsed: string;
  expanded: string;
  cardLeft: number;
  cardTop: number;
  cardWidth: number;
  cardHeight: number;
}

export function HeroSection() {
  const avatarExpanded = signal(false);
  const clipBox = signal<ClipBox | null>(null);
  const typedHighlight = signal<string>(
    messagesSignal.value.Home.Hero.statementHighlights[0] ??
      messagesSignal.value.Home.Hero.statementHighlight
  );

  let sectionEl: HTMLElement | null = null;
  let headingEl: HTMLHeadingElement | null = null;
  let statementEl: HTMLParagraphElement | null = null;
  let avatarSlotEl: HTMLDivElement | null = null;
  let highlighterEl: HTMLSpanElement | null = null;
  let scrollIndicatorEl: HTMLAnchorElement | null = null;

  const greetingText = computed(() => messagesSignal.value.Home.Hero.greeting);
  const startText = computed(() => messagesSignal.value.Home.Hero.statementStart);
  const endText = computed(() => messagesSignal.value.Home.Hero.statementEnd);
  const highlightList = computed(
    () => messagesSignal.value.Home.Hero.statementHighlights
  );

  ownEffect(() =>
    effect(() => {
      void localeSignal.value;
      const roles = highlightList.value;
      const firstRole = roles[0] ?? "";
      typedHighlight.value = firstRole;

      if (prefersReducedMotion() || roles.length <= 1) return;

      let roleIdx = 0;
      let charIdx = firstRole.length;
      let phase: "hold" | "delete" | "pause" | "type" = "hold";
      let timerId: number | undefined;

      const step = () => {
        const current = roles[roleIdx] ?? "";
        if (phase === "hold") {
          phase = "delete";
          timerId = window.setTimeout(step, 2200);
          return;
        }
        if (phase === "delete") {
          if (charIdx > 0) {
            charIdx -= 1;
            typedHighlight.value = current.slice(0, charIdx);
            timerId = window.setTimeout(step, 42);
            return;
          }
          roleIdx = (roleIdx + 1) % roles.length;
          phase = "pause";
          timerId = window.setTimeout(step, 220);
          return;
        }
        if (phase === "pause") {
          phase = "type";
          timerId = window.setTimeout(step, 80);
          return;
        }
        const nextWord = roles[roleIdx] ?? "";
        if (charIdx < nextWord.length) {
          charIdx += 1;
          typedHighlight.value = nextWord.slice(0, charIdx);
          timerId = window.setTimeout(step, 72);
          return;
        }
        phase = "hold";
        timerId = window.setTimeout(step, 0);
      };

      timerId = window.setTimeout(step, 2200);
      return () => {
        if (timerId !== undefined) window.clearTimeout(timerId);
      };
    })
  );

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
      if (headingEl) {
        animateElement(headingEl, {
          keyframes: [
            { opacity: 0, transform: "translateY(16px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          duration: 600,
          delay: 40,
          easing: EASE_EDITORIAL,
          fill: "both",
          reducedMotion: "respect",
        });
      }

      if (statementEl) {
        animateElement(statementEl, {
          keyframes: [
            { opacity: 0, transform: "translateY(18px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          duration: 650,
          delay: 180,
          easing: EASE_EDITORIAL,
          fill: "both",
          reducedMotion: "respect",
        });
      }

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
        animateElement(highlighterEl, {
          keyframes: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
          duration: 720,
          delay: 320,
          easing: EASE_EDITORIAL,
          fill: "both",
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
            <h1
              ref={(el) => {
                headingEl = el;
              }}
              class="kp-hero-h1"
            >
              {greetingText.value}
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

          <p
            ref={(el) => {
              statementEl = el;
            }}
            class="kp-hero-statement"
          >
            <span>{startText.value}</span>
            <span class="kp-hero-badge">
              <span
                ref={(el) => {
                  highlighterEl = el;
                }}
                aria-hidden="true"
                class="kp-hero-badge-bg"
              />
              <span class="kp-hero-badge-text">
                <span>{typedHighlight.value}</span>
                <span aria-hidden="true" class="kp-typing-cursor" />
              </span>
            </span>
            <span>{endText.value}</span>
          </p>
        </div>

        {/* 5 Individual Figma Project Cards — Bottom-Up Flower Blossom Fan */}
        <div dir="ltr" class="kp-hero-fan-wrap">
          <div class="kp-hero-fan">
            <div class="kp-hero-card kp-hero-card--dx">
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

            <div class="kp-hero-card kp-hero-card--etihad">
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

            <div class="kp-hero-card kp-hero-card--sobha">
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

            <div class="kp-hero-card kp-hero-card--talent">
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

            <div class="kp-hero-card kp-hero-card--nest">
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
                <div class="kp-hero-h1 kp-outline-h1">{greetingText.value}</div>
                <div class="kp-hero-avatar" />
              </div>

              <div class="kp-hero-statement kp-outline-stmt">
                <span>{startText.value}</span>
                <span class="kp-hero-badge">
                  <span>{typedHighlight.value}</span>
                </span>
                <span>{endText.value}</span>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </section>
  );
}
