import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Factory, Mail, MapPin, Phone } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { QuoteForm } from "@/components/site/quote-form";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { PRODUCT_INTERESTS, type ProductInterest } from "@/lib/quote.schema";
import { pageMeta } from "@/lib/seo";
import { contact } from "@/lib/site-data";

function isProductInterest(value: unknown): value is ProductInterest {
  return typeof value === "string" && PRODUCT_INTERESTS.some((option) => option === value);
}

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { product?: ProductInterest } => {
    const product = search["product"];
    return isProductInterest(product) ? { product } : {};
  },
  head: () => ({
    meta: pageMeta(
      "Contact — Otronix | Rubber Track Pads & Anti-Vibration Solutions",
      "Request a quote from Otronix International LLC in Austin, Texas, or reach our manufacturing partner Movil Rubtech India LLP in Ahmedabad.",
    ),
  }),
  component: Contact,
});

const linkClass =
  "rounded-sm text-foreground outline-hidden hover:text-primary focus-visible:ring-2 focus-visible:ring-ring";

function Contact() {
  const { product } = Route.useSearch();
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.usa.mapQuery)}`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Request a quote"
        subtitle="Tell us about your machine and the parts you need. Your inquiry goes straight to our team."
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Reveal className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <QuoteForm {...(product ? { product } : {})} />
        </Reveal>

        <div className="space-y-5">
          <Reveal delay={0.08} className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">USA office</h2>
            <p className="mt-1 text-sm text-muted-foreground">{contact.usa.company}</p>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  {contact.usa.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={`mailto:${contact.usa.email}`} className={`${linkClass} break-all`}>
                  {contact.usa.email}
                </a>
              </p>
            </address>
          </Reveal>

          <Reveal delay={0.12} className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">India — manufacturing partner</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {contact.india.company}, {contact.india.location}
            </p>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <p className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={contact.india.phoneHref} className={linkClass}>
                  {contact.india.phone}
                </a>
              </p>
              <p className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={`mailto:${contact.india.email}`} className={`${linkClass} break-all`}>
                  {contact.india.email}
                </a>
              </p>
              <p className="flex gap-3">
                <Factory aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <span className="block text-muted-foreground">Factory</span>
                  {contact.india.factoryLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
            </address>
          </Reveal>

          <Reveal
            delay={0.16}
            className="relative isolate flex min-h-48 flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-border bg-muted p-6 text-center"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-size-[32px_32px] opacity-60"
            />
            <MapPin aria-hidden="true" className="size-8 text-primary" />
            <p className="text-sm font-medium">{contact.usa.mapQuery}</p>
            <Button asChild variant="outline" size="sm">
              <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                Open in Google Maps <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
