import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { CompareToggle } from "@/components/site/compare-toggle";
import { ProductPhoto } from "@/components/site/product-photo";
import { WhatsAppButton } from "@/components/site/whatsapp-enquiry";
import { Button } from "@/components/ui/button";
import { type CatalogProduct } from "@/data/catalog";
import { SITE_URL } from "@/lib/seo";

export function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const { t } = useTranslation();
  const image = product.images[0];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-brand/60">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        tabIndex={-1}
        aria-hidden="true"
        className="block"
      >
        {image ? (
          <ProductPhoto
            src={image.src}
            alt=""
            priority={priority}
            className="aspect-4/3 [&>img]:transition-transform [&>img]:duration-500 group-hover:[&>img]:scale-105"
          />
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-brand">
          {t(`categories.${product.categoryId}`)}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight">{product.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{product.summary}</p>
        <p className="mt-4 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{t("card.application")}: </span>
          {product.application}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Button asChild size="sm">
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              aria-label={t("card.viewDetailsOf", { name: product.name })}
            >
              {t("common.viewDetails")} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link
              to="/contact"
              search={{ product: product.name }}
              aria-label={t("card.quoteFor", { name: product.name })}
            >
              {t("common.requestQuote")}
            </Link>
          </Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1 border-t border-border pt-3">
          <CompareToggle slug={product.slug} name={product.name} />
          <WhatsAppButton
            size="sm"
            variant="ghost"
            enquiry={{ product: product.name, url: `${SITE_URL}/products/${product.slug}` }}
            ariaLabel={t("card.whatsappFor", { name: product.name })}
          />
        </div>
      </div>
    </article>
  );
}
