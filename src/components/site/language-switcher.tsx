import { Globe } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { isLanguage, LANGUAGE_STORAGE_KEY, languages } from "@/i18n";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  // Apply the saved language after the page has loaded in English.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (isLanguage(saved) && saved !== i18n.language) void i18n.changeLanguage(saved);
    } catch {
      // Storage unavailable: stay in English.
    }
  }, [i18n]);

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const change = (code: string) => {
    if (!isLanguage(code)) return;
    void i18n.changeLanguage(code);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {
      // Ignore: the choice still applies to this visit.
    }
  };

  return (
    <Select value={isLanguage(i18n.language) ? i18n.language : "en"} onValueChange={change}>
      <SelectTrigger aria-label={t("nav.language")} className="h-9 w-auto gap-2">
        <Globe aria-hidden="true" className="size-4 text-brand" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {languages.map((language) => (
          <SelectItem key={language.code} value={language.code} lang={language.code}>
            {language.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
