import { For } from "@zaakiyjs/core";
import { CLIENT_LOGOS } from "../../data/portfolio";
import { isSafeAssetUrl } from "../ui/SafeImg";

const OPACITY_MAP: Record<string, string> = {
  "opacity-45": "0.45",
  "opacity-50": "0.5",
  "opacity-55": "0.55",
  "opacity-60": "0.6",
  "opacity-65": "0.65",
};

const REPEATED_LOGOS = [
  ...CLIENT_LOGOS.map((logo) => ({
    ...logo,
    uid: `${logo.id}-a`,
    opacity: OPACITY_MAP[logo.opacityClass] ?? "0.55",
  })),
  ...CLIENT_LOGOS.map((logo) => ({
    ...logo,
    uid: `${logo.id}-b`,
    opacity: OPACITY_MAP[logo.opacityClass] ?? "0.55",
  })),
];

export function ClientMarquee() {
  return (
    <section aria-label="Client brands" class="kp-marquee-section">
      <div class="kp-container kp-marquee-shell">
        <div aria-hidden="true" class="kp-marquee-fade-left" />
        <div aria-hidden="true" class="kp-marquee-fade-right" />

        <div dir="ltr" class="kp-marquee-viewport">
          <div class="kp-marquee-track">
            <For each={REPEATED_LOGOS} by={(logo) => logo.uid}>
              {(logo) => (
                <div class="kp-marquee-item">
                  <img
                    src="/assets/logos/etihad.png"
                    ref={(el) => {
                      if (el && isSafeAssetUrl(logo.src)) {
                        el.setAttribute("src", logo.src);
                      }
                    }}
                    alt={logo.name}
                    width={logo.width}
                    height={logo.height}
                    style={{
                      width: `${logo.width}px`,
                      height: `${logo.height}px`,
                      opacity: logo.opacity,
                    }}
                    class={
                      logo.fit === "fill"
                        ? "kp-marquee-logo kp-marquee-logo--fill"
                        : "kp-marquee-logo kp-marquee-logo--contain"
                    }
                  />
                </div>
              )}
            </For>
          </div>
        </div>
      </div>
    </section>
  );
}
