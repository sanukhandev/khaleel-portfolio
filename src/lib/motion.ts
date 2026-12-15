import { animateElement, observeViewport } from "@zaakiyjs/motion";

export const EASE_EDITORIAL = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_BLOSSOM = "cubic-bezier(0.16, 1, 0.3, 1)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Registers owner-scoped viewport reveals powered by @zaakiyjs/motion
 * on all `[data-reveal]` elements within `root`.
 * Returns a disposer that disconnects all IntersectionObservers.
 */
export function attachViewportReveals(root: ParentNode = document): () => void {
  if (typeof document === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  const elements = root.querySelectorAll<HTMLElement>("[data-reveal]");
  const disposers: Array<() => void> = [];

  elements.forEach((el) => {
    const delayMs = Number(el.dataset.revealDelay ?? "0") || 0;
    const yOffset = Number(el.dataset.revealY ?? "18") || 18;
    const durationMs = Number(el.dataset.revealDuration ?? "650") || 650;

    const handle = observeViewport(el, {
      once: true,
      threshold: 0.15,
      rootMargin: "0px 0px -32px 0px",
      onEnter: () => {
        animateElement(el, {
          keyframes: [
            { opacity: 0.15, transform: `translateY(${yOffset}px)` },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          duration: durationMs,
          delay: delayMs,
          easing: EASE_EDITORIAL,
          fill: "both",
          reducedMotion: "respect",
        });
      },
    });

    disposers.push(() => handle.dispose());
  });

  return () => {
    for (const dispose of disposers) {
      dispose();
    }
  };
}
