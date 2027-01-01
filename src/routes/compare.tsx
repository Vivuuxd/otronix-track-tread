import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { ProductPhoto } from "@/components/site/product-photo";
import { Button } from "@/components/ui/button";
import { applications, productBySlug, type CatalogProduct } from "@/data/catalog";
import { useCompare } from "@/lib/compare";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/compare")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      ...pageMeta(
        "Compare products — Otronix",
        "Compare up to three Otronix products side by side using details documented in the catalogue.",
      ),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Compare,
});

function Compare() {
  const { t } = useTranslation();
  const { slugs, remove, clear } = useCompare();
  const products = slugs
    .map((slug) => productBySlug(slug))
    .filter((product): product is CatalogProduct => Boolean(product));
  const missing = t("common.notDocumented");
  const rows: { label: string; value: (product: CatalogProduct) => string }[] = [
    { label: t("compare.category"), value: (p) => t(`categories.${p.categoryId}`) },
    { label: t("compare.application"), value: (p) => p.application },
    {
      label: t("compare.equipment"),
      value: (p) =>
        applications
          .filter((item) => p.applications.includes(item.id))
          .map((item) => t(`applications.${item.id}`))
          .join(", "),
    },
    { label: t("compare.material"), value: (p) => p.material ?? missing },
    { label: t("compare.hardness"), value: (p) => p.hardness ?? missing },
    { label: t("compare.sizes"), value: (p) => p.sizes ?? missing },
    {
      label: t("compare.specs"),
      value: (p) => (p.tables.length ? p.tables.map((table) => table.title).join("; ") : missing),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t("compare.title")}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{t("compare.subtitle")}</p>

      {products.length === 0 ? (
        <div className="mt-8 rounded-lg border border-border bg-card p-8">
          <p className="text-sm text-muted-foreground">{t("compare.empty")}</p>
          <Button asChild className="mt-5">
            <Link to="/products">{t("common.viewProducts")}</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/contact">{t("compare.quoteSelected")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/products">{t("compare.addMore")}</Link>
            </Button>
            <Button type="button" variant="ghost" onClick={clear}>
              {t("compare.clear")}
            </Button>
          </div>
          <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full min-w-160 border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th scope="col" className="w-36 p-4 align-bottom text-muted-foreground">
                    {t("compare.attribute")}
                  </th>
                  {products.map((product) => (
                    <th key={product.slug} scope="col" className="p-4 align-top font-normal">
                      {product.images[0] ? (
                        <ProductPhoto
                          src={product.images[0].src}
                          alt={product.images[0].alt}
                          className="aspect-4/3 rounded-md"
                        />
                      ) : null}
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="mt-3 block rounded-sm font-semibold outline-hidden hover:text-brand focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {product.name}
                      </Link>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="mt-2 px-2"
                        aria-label={t("compare.removeOf", { name: product.name })}
                        onClick={() => remove(product.slug)}
                      >
                        {t("compare.remove")}
                      </Button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-border">
                    <th scope="row" className="p-4 align-top font-medium text-muted-foreground">
                      {row.label}
                    </th>
                    {products.map((product) => (
                      <td key={product.slug} className="p-4 align-top">
                        {row.value(product)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
