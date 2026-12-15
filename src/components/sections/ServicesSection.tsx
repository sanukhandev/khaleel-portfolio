import { For } from "@zaakiyjs/core";
import { SERVICE_ITEMS } from "../../data/portfolio";
import { messagesSignal } from "../../i18n/locale";
import { isSafeAssetUrl } from "../ui/SafeImg";

const INDEXED_SERVICES = SERVICE_ITEMS.map((item, idx) => ({
  ...item,
  delayMs: idx * 80,
}));

export function ServicesSection() {
  return (
    <section class="kp-services">
      <div class="kp-container">
        <div data-reveal="true" class="kp-section-head">
          <h2 class="kp-section-title">
            {messagesSignal.value.Home.Services.title}
          </h2>
        </div>

        <div class="kp-services-list">
          <For each={INDEXED_SERVICES} by={(item) => item.key}>
            {(item) => (
              <div
                data-reveal="true"
                data-reveal-delay={item.delayMs}
                class="kp-service-row"
              >
                <div class="kp-service-thumb">
                  <img
                    src="/assets/services/service-web-mobile.png"
                    ref={(el) => {
                      if (el && isSafeAssetUrl(item.image)) {
                        el.setAttribute("src", item.image);
                      }
                    }}
                    alt={messagesSignal.value.Home.Services.items[item.key].title}
                  />
                </div>

                <div class="kp-service-body">
                  <span class="kp-service-num">
                    {messagesSignal.value.Home.Services.items[item.key].number}
                  </span>

                  <div class="kp-service-text">
                    <h3 class="kp-service-title">
                      {messagesSignal.value.Home.Services.items[item.key].title}
                    </h3>
                    <p class="kp-service-desc">
                      {messagesSignal.value.Home.Services.items[item.key].description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
