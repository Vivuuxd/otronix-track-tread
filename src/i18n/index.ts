import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { en } from "./locales/en";
import { es } from "./locales/es";
import { hi } from "./locales/hi";
import { pt } from "./locales/pt";

/** Add a language here and a file in ./locales; the switcher picks it up. */
export const languages = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
  { code: "hi", label: "हिन्दी" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];
export const LANGUAGE_STORAGE_KEY = "otronix-language";

export function isLanguage(value: unknown): value is LanguageCode {
  return languages.some((language) => language.code === value);
}

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      pt: { translation: pt },
      hi: { translation: hi },
    },
    // Pages are always rendered in English first; the visitor's saved language is applied
    // after the page loads, so server and browser output match.
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    initAsync: false,
    react: { useSuspense: false },
  });
}

export default i18n;
