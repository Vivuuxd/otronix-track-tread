import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { products } from "@/lib/site-data";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: pageMeta(
      "Products — Otronix | Rubber Track Pads & Anti-Vibration Solutions",
      "Rubber track pads, compector pads, paver tyres and crusher mounts for pavers, excavators, milling machines and crushing plant.",
    ),
  }),
  component: Products,
});

function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Rubber products for heavy machinery"
        subtitle="Four product lines for paving, earth moving and crushing equipment. Ask for a quote on any of them."
      />
      <section aria-label="Product list" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((product, index) => (
            <Reveal key={product.name} delay={(index % 2) * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading={index < 2 ? "eager" : "lazy"}
                  className="aspect-16/10 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-2xl font-bold tracking-tight">{product.name}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{product.summary}</p>

                  <div className="mt-5">
                    <Badge variant="secondary">Application</Badge>
                    <p className="mt-2 text-sm">{product.application}</p>
                  </div>

                  <div className="mt-5">
                    <Badge variant="secondary">Key features</Badge>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex gap-2">
                          <Check
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-7">
                    <Button asChild>
                      <Link
                        to="/contact"
                        search={{ product: product.name }}
                        aria-label={`Request quote for ${product.name}`}
                      >
                        Request quote
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
