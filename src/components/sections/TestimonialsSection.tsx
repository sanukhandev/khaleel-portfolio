import { For, onMount, ownEffect, Show } from "@zaakiyjs/core";
import { computed, effect, signal } from "@zaakiyjs/signals";
import { TESTIMONIAL_ITEMS } from "../../data/portfolio";
import { isRtlSignal, messagesSignal } from "../../i18n/locale";
import { EASE_EDITORIAL, prefersReducedMotion } from "../../lib/motion";
import { mountZaakiyPicture } from "../../lib/zaakiy-images";
import { ArrowIcon } from "../ui/ArrowIcon";

const AUTOPLAY_INTERVAL_MS = 6000;
const SWIPE_THRESHOLD_PX = 45;

const INDEXED_TESTIMONIALS = TESTIMONIAL_ITEMS.map((item, idx) => ({
  ...item,
  idx,
}));

export function TestimonialsSection() {
  const activeIndex = signal(0);
  const stride = signal(486);
  const isPaused = signal(false);

  let trackEl: HTMLDivElement | null = null;
  let viewportEl: HTMLDivElement | null = null;
  let firstCardEl: HTMLElement | null = null;
  let touchStartX: number | null = null;

  const total = TESTIMONIAL_ITEMS.length;

  const handlePrev = () => {
    const prev = activeIndex.value;
    activeIndex.value = prev === 0 ? total - 1 : prev - 1;
  };

  const handleNext = () => {
    activeIndex.value = (activeIndex.value + 1) % total;
  };

  onMount(() => {
    const measureStride = () => {
      if (!firstCardEl || !trackEl) return;
      const cardWidth = firstCardEl.getBoundingClientRect().width;
      const styles = window.getComputedStyle(trackEl);
      const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
      const nextStride = Math.round(cardWidth + gap);
      if (nextStride > 0) {
        stride.value = nextStride;
      }
    };

    measureStride();

    const observer = new ResizeObserver(measureStride);
    if (firstCardEl) observer.observe(firstCardEl);
    if (trackEl) observer.observe(trackEl);

    const onTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0]?.clientX ?? null;
      isPaused.value = true;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const startX = touchStartX;
      const endX = e.changedTouches[0]?.clientX ?? null;
      touchStartX = null;
      isPaused.value = false;

      if (startX === null || endX === null) return;
      const deltaX = endX - startX;
      if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;

      const isRtl = isRtlSignal.value;
      if (deltaX < 0) {
        if (isRtl) handlePrev();
        else handleNext();
      } else {
        if (isRtl) handleNext();
        else handlePrev();
      }
    };

    const vp = viewportEl;
    if (vp) {
      vp.addEventListener("touchstart", onTouchStart, { passive: true });
      vp.addEventListener("touchend", onTouchEnd, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (vp) {
        vp.removeEventListener("touchstart", onTouchStart);
        vp.removeEventListener("touchend", onTouchEnd);
      }
    };
  });

  ownEffect(() =>
    effect(() => {
      if (isPaused.value || prefersReducedMotion() || total <= 1) return;
      const timer = window.setInterval(() => {
        activeIndex.value = (activeIndex.value + 1) % total;
      }, AUTOPLAY_INTERVAL_MS);
      return () => {
        window.clearInterval(timer);
      };
    })
  );

  const handleKeyDown = (e: KeyboardEvent) => {
    const isRtl = isRtlSignal.value;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (isRtl) handlePrev();
      else handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (isRtl) handleNext();
      else handlePrev();
    }
  };

  const progressOrigin = computed(() => (isRtlSignal.value ? "right" : "left"));
  const progressTransform = computed(
    () => `scaleX(${(activeIndex.value + 1) / total})`
  );
  const trackTransform = computed(() => {
    const x = isRtlSignal.value
      ? activeIndex.value * stride.value
      : -(activeIndex.value * stride.value);
    return `translateX(${x}px)`;
  });

  return (
    <section
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      onMouseEnter={() => {
        isPaused.value = true;
      }}
      onMouseLeave={() => {
        isPaused.value = false;
      }}
      onFocus={() => {
        isPaused.value = true;
      }}
      onBlur={() => {
        isPaused.value = false;
      }}
      onKeyDown={handleKeyDown}
      class="kp-testimonials"
    >
      <div class="kp-container kp-testimonials-row">
        <div data-reveal="true" class="kp-testimonials-left">
          <img
            src="/assets/icons/quote-lg.svg"
            alt=""
            width={77}
            height={55}
            aria-hidden="true"
            class="kp-quote-lg"
          />

          <div class="kp-testimonials-head">
            <h2 id="testimonials-heading" class="kp-testimonials-title">
              <span>{messagesSignal.value.Home.Testimonials.titleLine1}</span>
              <span>{messagesSignal.value.Home.Testimonials.titleLine2}</span>
            </h2>

            <div class="kp-carousel-controls">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={messagesSignal.value.Home.Testimonials.prevLabel}
                class="kp-carousel-btn"
              >
                <Show
                  when={activeIndex.value === 0}
                  fallback={<ArrowIcon variant="dark" direction="backward" />}
                >
                  <ArrowIcon variant="muted" direction="backward" />
                </Show>
              </button>

              <div class="kp-progress-track">
                <div
                  class="kp-progress-fill"
                  style={{
                    transformOrigin: progressOrigin.value,
                    transform: progressTransform.value,
                    transition: `transform 450ms ${EASE_EDITORIAL}`,
                  }}
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={messagesSignal.value.Home.Testimonials.nextLabel}
                class="kp-carousel-btn"
              >
                <Show
                  when={activeIndex.value === total - 1}
                  fallback={<ArrowIcon variant="dark" direction="forward" />}
                >
                  <ArrowIcon variant="muted" direction="forward" />
                </Show>
              </button>
            </div>
          </div>
        </div>

        <div
          ref={(el) => {
            viewportEl = el;
          }}
          class="kp-carousel-viewport"
        >
          <div
            ref={(el) => {
              trackEl = el;
            }}
            style={{
              transform: trackTransform.value,
              transition: `transform 550ms ${EASE_EDITORIAL}`,
            }}
            class="kp-carousel-track"
          >
            <For each={INDEXED_TESTIMONIALS} by={(item) => item.key}>
              {(item) => (
                <article
                  ref={(el) => {
                    if (item.idx === 0) firstCardEl = el;
                  }}
                  aria-current={activeIndex.value === item.idx ? "true" : undefined}
                  onClick={() => {
                    activeIndex.value = item.idx;
                  }}
                  class={
                    activeIndex.value === item.idx
                      ? "kp-testimonial-card kp-testimonial-card--active"
                      : "kp-testimonial-card kp-testimonial-card--inactive"
                  }
                >
                  <div class="kp-testimonial-top">
                    <div class="kp-testimonial-author">
                      <div class="kp-testimonial-avatar">
                        <Show
                          when={item.avatar !== null}
                          fallback={
                            <span
                              aria-hidden="true"
                              class="kp-testimonial-initials"
                            >
                              {item.initials}
                            </span>
                          }
                        >
                          <span
                            class="kp-pic-host"
                            ref={(el) => {
                              if (item.avatar) {
                                mountZaakiyPicture(el, item.avatar, {
                                  alt: messagesSignal.value.Home.Testimonials.items[item.key].name,
                                  sizes: "80px",
                                  priority: false,
                                });
                              }
                            }}
                          />
                        </Show>
                      </div>

                      <div class="kp-testimonial-meta">
                        <h3 class="kp-testimonial-name">
                          {messagesSignal.value.Home.Testimonials.items[item.key].name}
                        </h3>
                        <p class="kp-testimonial-role">
                          {messagesSignal.value.Home.Testimonials.items[item.key].role}
                        </p>
                      </div>
                    </div>

                    <img
                      src="/assets/icons/quote-sm.svg"
                      alt=""
                      width={39}
                      height={28}
                      aria-hidden="true"
                      class="kp-quote-sm"
                    />
                  </div>

                  <p class="kp-testimonial-quote">
                    {messagesSignal.value.Home.Testimonials.items[item.key].quote}
                  </p>
                </article>
              )}
            </For>
          </div>
        </div>
      </div>
    </section>
  );
}
