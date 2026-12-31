import { Link } from "@tanstack/react-router";
import { GitCompareArrows } from "lucide-react";
import { useTranslation } from "react-i18next";

import { LanguageSwitcher } from "@/components/site/language-switcher";
import { Logo } from "@/components/site/logo";
import { useCompare } from "@/lib/compare";

export function SiteHeader() {
  const { t } = useTranslation();
  const { slugs } = useCompare();
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 sm:px-8">
        <Logo />
        <div className="flex items-center gap-2">
          <Link
            to="/compare"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-input px-3 text-sm outline-hidden transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GitCompareArrows aria-hidden="true" className="size-4 text-brand" />
            <span className="hidden sm:inline">{t("nav.compare")}</span>
            <span className="tabular-nums text-muted-foreground" aria-hidden="true">
              {slugs.length}
            </span>
            <span className="sr-only">{t("compare.selected", { count: slugs.length })}</span>
          </Link>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
