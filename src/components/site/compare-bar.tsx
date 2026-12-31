import { Link, useLocation } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { productBySlug } from "@/data/catalog";
import { MAX_COMPARE, useCompare } from "@/lib/compare";

/** Bar above the dock listing the products picked for comparison. */
export function CompareBar() {
  const { t } = useTranslation();
  const { slugs, remove, clear } = useCompare();
  const pathname = useLocation({ select: (location) => location.pathname });
  if (slugs.length === 0 || pathname === "/compare") return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center pl-4 pr-18 sm:px-20">
      <section
        aria-label={t("compare.bar")}
        className="pointer-events-auto flex max-w-full flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-border bg-card/95 px-3 py-2 shadow-lg backdrop-blur-md"
      >
        <p className="text-xs text-muted-foreground" role="status">
          {t("compare.selected", { count: slugs.length })}
        </p>
        <ul className="hidden items-center gap-1.5 md:flex">
          {slugs.map((slug) => {
            const product = productBySlug(slug);
            if (!product) return null;
            return (
              <li
                key={slug}
                className="flex items-center gap-1 rounded-sm bg-secondary py-0.5 pl-2 pr-1 text-xs"
              >
                <span className="max-w-40 truncate">{product.name}</span>
                <button
                  type="button"
                  aria-label={t("compare.removeOf", { name: product.name })}
                  onClick={() => remove(slug)}
                  className="rounded-sm p-0.5 text-muted-foreground outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <Button asChild size="sm">
            <Link to="/compare">
              {t("compare.open")} ({slugs.length}/{MAX_COMPARE})
            </Link>
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={clear}>
            {t("compare.clear")}
          </Button>
        </div>
      </section>
    </div>
  );
}
