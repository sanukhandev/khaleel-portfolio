import { mount } from "@zaakiyjs/dom";
import "virtual:zaakiy-styles.css";
import "./styles/portfolio.css";
import { applyDocumentLocale, localeSignal } from "./i18n/locale";
import { App } from "./App";

applyDocumentLocale(localeSignal.value);

const target = document.getElementById("app");
if (!target) {
  throw new Error("Missing #app mount container");
}

mount(() => <App />, target);
