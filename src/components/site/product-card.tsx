import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ProductPhoto } from "@/components/site/product-photo";
import { Button } from "@/components/ui/button";
import { categoryById, type CatalogProduct } from "@/data/catalog";

export function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const category = categoryById(product.categoryId);
  const image = product.images[0];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/60">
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
        <p className="text-xs font-medium uppercase tracking-wider text-primary">{category.name}</p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight">{product.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{product.summary}</p>
        <p className="mt-4 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Application: </span>
          {product.application}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Button asChild size="sm">
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              aria-label={`View details of ${product.name}`}
            >
              View details <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link
              to="/contact"
              search={{ product: product.name }}
              aria-label={`Request a quote for ${product.name}`}
            >
              Request a quote
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
