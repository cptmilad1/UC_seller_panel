"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import fa from "./locales/fa.json";
import ps from "./locales/ps.json";

const supportedLanguages = ["en", "fa", "ps"] as const;
type SupportedLanguage = (typeof supportedLanguages)[number];

function getInitialLanguage(): SupportedLanguage {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("novacart-language");
  return supportedLanguages.includes(saved as SupportedLanguage)
    ? (saved as SupportedLanguage)
    : "en";
}

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      fa: { translation: fa },
      ps: { translation: ps },
    },
    lng: getInitialLanguage(),
    fallbackLng: "en",
    supportedLngs: [...supportedLanguages],
    interpolation: { escapeValue: false },
    initImmediate: false,
  });

  i18n.on("languageChanged", (language) => {
    if (typeof document === "undefined") return;
    const normalized = supportedLanguages.includes(language as SupportedLanguage)
      ? language
      : "en";
    document.documentElement.lang = normalized;
    document.documentElement.dir = normalized === "en" ? "ltr" : "rtl";
    window.localStorage.setItem("novacart-language", normalized);
  });
}

export default i18n;
