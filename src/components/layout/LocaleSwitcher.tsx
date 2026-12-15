import { computed } from "@zaakiyjs/signals";
import { localeSignal, messagesSignal } from "../../i18n/locale";
import { switchLocale } from "../../router/app-router";

export function LocaleSwitcher() {
  const ariaLabel = computed(() =>
    localeSignal.value === "en"
      ? "Switch language to Arabic"
      : "Switch language to English"
  );

  const handleSwitch = () => {
    const nextLocale = localeSignal.value === "en" ? "ar" : "en";
    switchLocale(nextLocale);
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={ariaLabel.value}
      class="kp-locale-btn"
    >
      {messagesSignal.value.Nav.switchLanguage}
    </button>
  );
}
