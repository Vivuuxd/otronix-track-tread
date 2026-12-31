import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { useState } from "react";

import { ProductCard } from "@/components/site/product-card";
import { ProductPhoto } from "@/components/site/product-photo";
import { QuoteForm } from "@/components/site/quote-form";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  applications,
  categoryById,
  CONTACT_FOR_SPECS,
  productBySlug,
  relatedProducts,
  type CatalogProduct,
  type ProductImage,
} from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const product = productBySlug(params.slug);
    if (!product) throw notFound();
    return { name: product.name, summary: product.summary, application: product.application };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(
          `${loaderData.name} — Otronix`,
          `${loaderData.summary} Application: ${loaderData.application}`,
        )
      : [
          ...pageMeta(
            "Product not found — Otronix",
            "This product is not in the Otronix catalogue.",
          ),
          { name: "robots", content: "noindex" },
        ],
  }),
  component: ProductDetail,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-32 text-center sm:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Product not found</h1>
      <p className="mt-3 text-muted-foreground">
        This product is not in our catalogue. It may have been renamed.
      </p>
      <Button asChild className="mt-8">
        <Link to="/products">Back to all products</Link>
      </Button>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-2xl px-5 py-32 text-center sm:px-8">
      <h1 className="text-3xl font-bold tracking-tight">This product didn't load</h1>
      <Button asChild className="mt-8">
        <Link to="/products">Back to all products</Link>
      </Button>
    </div>
  );
}

function Gallery({ images, note }: { images: ProductImage[]; note: string | undefined }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  if (!current) return null;
  return (
    <div>
      <ProductPhoto
        src={current.src}
        alt={current.alt}
        priority
        className="aspect-square rounded-xl border border-border"
      />
      {images.length > 1 ? (
        <ul aria-label="More photos" className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {images.map((image, position) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`Show photo ${position + 1} of ${images.length}`}
                aria-current={position === index ? "true" : undefined}
                onClick={() => setIndex(position)}
                className={cn(
                  "block w-full overflow-hidden rounded-md border outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  position === index ? "border-primary" : "border-border hover:border-primary/60",
                )}
              >
                <ProductPhoto src={image.src} alt="" className="aspect-square" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {note ? <p className="mt-3 text-xs text-muted-foreground">{note}</p> : null}
    </div>
  );
}

function SpecTables({ product }: { product: CatalogProduct }) {
  if (product.tables.length === 0) {
    return <p className="mt-4 text-sm text-muted-foreground">{CONTACT_FOR_SPECS}.</p>;
  }
  return (
    <div className="mt-6 space-y-8">
      {product.tables.map((table) => (
        <div key={table.title}>
          <h3 className="font-semibold">{table.title}</h3>
          {table.note ? <p className="mt-1 text-xs text-muted-foreground">{table.note}</p> : null}
          <div className="mt-3 max-h-128 overflow-auto rounded-xl border border-border bg-card">
            <Table>
              <TableHeader className="sticky top-0 bg-secondary">
                <TableRow>
                  {table.columns.map((column) => (
                    <TableHead key={column} className="whitespace-nowrap text-foreground">
                      {column}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {table.rows.map((row, rowIndex) => (
                  <TableRow key={`${table.title}-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <TableCell
                        key={`${table.title}-${rowIndex}-${cellIndex}`}
                        className={cn(
                          "align-top text-muted-foreground",
                          cellIndex === 0 && "whitespace-nowrap font-medium text-foreground",
                        )}
                      >
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductDetail() {
  const { slug } = Route.useParams();
  const product = productBySlug(slug);
  if (!product) return <ProductNotFound />;
  const category = categoryById(product.categoryId);
  const related = relatedProducts(product);
  const applicationLabels = applications.filter((item) => product.applications.includes(item.id));

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
            <li>
              <Link
                to="/products"
                className="rounded-sm outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li>
              <Link
                to="/products"
                search={{ category: category.id }}
                hash="catalogue"
                className="rounded-sm outline-hidden hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {category.name}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="text-foreground">
              {product.name}
            </li>
          </ol>
        </nav>

        <section className="mt-8 grid gap-10 lg:grid-cols-2">
          <Gallery key={product.slug} images={product.images} note={product.imageNote} />
          <div>
            <Badge variant="secondary">{category.name}</Badge>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg font-light text-muted-foreground">{product.summary}</p>

            <dl className="mt-7 divide-y divide-border rounded-xl border border-border bg-card text-sm">
              <div className="grid gap-1 p-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="text-muted-foreground">Application</dt>
                <dd>{product.application}</dd>
              </div>
              <div className="grid gap-1 p-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="text-muted-foreground">Material</dt>
                <dd>{product.material ?? CONTACT_FOR_SPECS}</dd>
              </div>
              <div className="grid gap-1 p-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="text-muted-foreground">Sizes</dt>
                <dd>{product.sizes ?? CONTACT_FOR_SPECS}</dd>
              </div>
              <div className="grid gap-1 p-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="text-muted-foreground">Manufactured by</dt>
                <dd>Movil Rubtech India LLP, Ahmedabad, India</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#quote">
                  Request a quote <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/products">All products</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="text-2xl font-bold tracking-tight">
            Overview
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h2 id="applications-heading" className="mt-10 text-2xl font-bold tracking-tight">
            Applications
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">{product.application}</p>
          <ul aria-labelledby="applications-heading" className="mt-4 flex flex-wrap gap-2">
            {applicationLabels.map((item) => (
              <li key={item.id}>
                <Link
                  to="/products"
                  search={{ application: item.id }}
                  hash="catalogue"
                  className="rounded-full outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Badge variant="outline" className="hover:border-primary">
                    {item.label}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-2xl font-bold tracking-tight">
            Key features
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {product.features.map((feature) => (
              <li key={feature} className="flex gap-2.5">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="specs-heading" className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <h2 id="specs-heading" className="text-2xl font-bold tracking-tight">
          Technical specifications
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Figures are taken from the Movil Rubtech product catalogue. For anything not listed here,
          contact us for specifications.
        </p>
        <SpecTables product={product} />
      </section>

      <section
        id="quote"
        aria-label="Request a quote"
        className="mx-auto mt-16 grid max-w-6xl scroll-mt-6 gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      >
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Request a quote</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Tell us your machine make and model, the part number if you have it, and the quantity
            you need. We will confirm fitment and reply by email.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <QuoteForm
            key={product.slug}
            product={product.name}
            title={`Quote for ${product.name}`}
          />
        </div>
      </section>

      <section aria-labelledby="related-heading" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal>
          <h2 id="related-heading" className="text-2xl font-bold tracking-tight">
            Related products
          </h2>
        </Reveal>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <ProductCard product={item} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
