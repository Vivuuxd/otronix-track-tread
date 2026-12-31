import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";

import { ProductCard } from "@/components/site/product-card";
import { ProductPhoto } from "@/components/site/product-photo";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Hero } from "@/components/ui/tailwind-css-background-snippet";
import {
  applications,
  catalog,
  categories,
  filterCatalog,
  type CatalogFilter,
} from "@/data/catalog";
import { img } from "@/data/product-images";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

const text = (value: unknown) => (typeof value === "string" && value ? value : undefined);

function compact(filter: CatalogFilter): CatalogFilter {
  const next: CatalogFilter = {};
  if (filter.q) next.q = filter.q;
  if (filter.category) next.category = filter.category;
  if (filter.application) next.application = filter.application;
  if (filter.sort) next.sort = filter.sort;
  return next;
}

export const Route = createFileRoute("/products/")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): CatalogFilter => {
    const filter: CatalogFilter = {};
    const q = text(search["q"]);
    const category = text(search["category"]);
    const application = text(search["application"]);
    const sort = text(search["sort"]);
    if (q) filter.q = q;
    if (category) filter.category = category;
    if (application) filter.application = application;
    if (sort) filter.sort = sort;
    return filter;
  },
  head: () => ({
    meta: pageMeta(
      "Products — Otronix | Track Pads, Roller Pads, Crusher & Anti-Vibration Mounts",
      "Browse the Otronix catalogue: excavator and paver track pads, vibrating roller pads, piling and crusher mounts, anti-vibration mounts and solid paver tyres.",
    ),
  }),
  component: Products,
});

const ALL = "all";

const chipClass =
  "shrink-0 rounded-full border px-4 py-1.5 text-sm outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring";

function Products() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterCatalog(search);
  const filtered = Boolean(search.q || search.category || search.application);

  const update = (patch: CatalogFilter) =>
    navigate({
      to: ".",
      search: (prev) => compact({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });

  return (
    <>
      <Hero soft>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Badge variant="secondary">Product catalogue</Badge>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Rubber-to-metal bonded parts for heavy machinery
            </h1>
            <p className="mt-4 max-w-xl text-lg font-light text-muted-foreground">
              Track pads, vibrating roller pads, crusher and piling mounts, anti-vibration mounts
              and solid tyres, moulded from natural rubber or PU rubber and tested before dispatch
              by our manufacturing partner, Movil Rubtech India LLP.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#catalogue">
                  Explore products <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Send enquiry</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="grid grid-cols-2 gap-3"
          >
            <ProductPhoto
              src={img.p0083}
              alt="Bolt-on rubber excavator track pad with fixing bolts"
              priority
              className="col-span-2 aspect-16/9 rounded-xl border border-border"
            />
            <ProductPhoto
              src={img.p0026}
              alt="Yellow PU four-hole paver track pad on a steel plate"
              priority
              className="aspect-4/3 rounded-xl border border-border"
            />
            <ProductPhoto
              src={img.p0043}
              alt="Crusher mount with rubber bonded between steel plates"
              priority
              className="aspect-4/3 rounded-xl border border-border"
            />
          </motion.div>
        </div>
      </Hero>

      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
      >
        <Reveal>
          <h2 id="categories-heading" className="text-3xl font-bold tracking-tight">
            Browse by product family
          </h2>
          <p className="mt-3 max-w-2xl font-light text-muted-foreground">
            Seven product families from one catalogue. Pick a family to filter the list below.
          </p>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category, index) => {
            const count = catalog.filter((product) => product.categoryId === category.id).length;
            return (
              <li key={category.id}>
                <Reveal delay={(index % 4) * 0.05} className="h-full">
                  <Link
                    to="/products"
                    search={{ category: category.id }}
                    hash="catalogue"
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card outline-hidden transition-colors hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ProductPhoto
                      src={category.image}
                      alt={category.alt}
                      className="aspect-4/3 [&>img]:transition-transform [&>img]:duration-500 group-hover:[&>img]:scale-105"
                    />
                    <span className="flex flex-1 flex-col p-4">
                      <span className="font-semibold">{category.name}</span>
                      <span className="mt-1.5 text-xs text-muted-foreground sm:text-sm">
                        {category.description}
                      </span>
                      <span className="mt-auto pt-3 text-xs text-primary">
                        {count} {count === 1 ? "product" : "products"}
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        id="catalogue"
        aria-labelledby="catalogue-heading"
        className="scroll-mt-6 border-t border-border bg-card/40"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 id="catalogue-heading" className="text-3xl font-bold tracking-tight">
            Product catalogue
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="space-y-2 sm:col-span-2 lg:col-span-1">
              <Label htmlFor="product-search">Search</Label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id="product-search"
                  type="search"
                  placeholder="Product name, part number or machine model"
                  value={search.q ?? ""}
                  onChange={(event) => update({ q: event.target.value })}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="application-filter">Application</Label>
              <Select
                value={search.application ?? ALL}
                onValueChange={(value) => update({ application: value === ALL ? "" : value })}
              >
                <SelectTrigger id="application-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>All applications</SelectItem>
                  {applications.map((application) => (
                    <SelectItem key={application.id} value={application.id}>
                      {application.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sort-order">Sort by</Label>
              <Select
                value={search.sort ?? ALL}
                onValueChange={(value) => update({ sort: value === ALL ? "" : value })}
              >
                <SelectTrigger id="sort-order">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Catalogue order</SelectItem>
                  <SelectItem value="name-asc">Name A to Z</SelectItem>
                  <SelectItem value="name-desc">Name Z to A</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter by product family"
            className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            <button
              type="button"
              aria-pressed={!search.category}
              onClick={() => update({ category: "" })}
              className={cn(
                chipClass,
                search.category
                  ? "border-border bg-secondary text-muted-foreground hover:text-foreground"
                  : "border-primary bg-primary text-primary-foreground",
              )}
            >
              All products
            </button>
            {categories.map((category) => {
              const active = search.category === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ category: active ? "" : category.id })}
                  className={cn(
                    chipClass,
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-secondary text-muted-foreground hover:text-foreground",
                  )}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm text-muted-foreground">
              Showing {results.length} of {catalog.length} products
            </p>
            {filtered ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => update({ q: "", category: "", application: "" })}
              >
                <X aria-hidden="true" /> Clear filters
              </Button>
            ) : null}
          </div>

          {results.length > 0 ? (
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product) => (
                <li key={product.slug}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-xl border border-border bg-card p-10 text-center">
              <p className="font-semibold">No products match these filters.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Clear the filters, or send us your machine model or part number and we will check it
                for you.
              </p>
              <Button asChild className="mt-6">
                <Link to="/contact">Send enquiry</Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
