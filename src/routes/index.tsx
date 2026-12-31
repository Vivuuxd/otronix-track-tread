import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Handshake, HeartHandshake, ShieldCheck, Target } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/ui/tailwind-css-background-snippet";
import { pageMeta, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";
import { ProductPhoto } from "@/components/site/product-photo";
import { categories } from "@/data/catalog";
import { industries } from "@/lib/site-data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({ meta: pageMeta(SITE_TITLE, SITE_DESCRIPTION) }),
  component: Index,
});

const reasons = [
  {
    icon: Handshake,
    title: "Close to our customers",
    text: "An office in Austin, Texas, so buyers deal with a team in their own market.",
  },
  {
    icon: Target,
    title: "Focused on value",
    text: "A new manufacturing approach where value means customer satisfaction through quality and service.",
  },
  {
    icon: ShieldCheck,
    title: "Specialists in rubber",
    text: "Rubber-to-metal bonded parts are the whole range: track pads, mounts and solid tyres for the machines that depend on them.",
  },
  {
    icon: HeartHandshake,
    title: "Direct from the manufacturer",
    text: "Every product is made by our manufacturing partner, Movil Rubtech India LLP, in Ahmedabad.",
  },
];

function Index() {
  return (
    <>
      <Hero className="flex min-h-[88vh] items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto w-full max-w-6xl px-5 py-24 text-center sm:px-8"
        >
          <div className="mb-8 text-3xl font-extrabold tracking-tight" aria-hidden="true">
            <span className="text-primary">O</span>tronix
          </div>
          <Badge className="gap-2 px-3 py-1">
            <span className="size-1.5 rounded-full bg-primary-foreground" aria-hidden="true" />
            Coming soon to USA
          </Badge>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Reliability. Innovation. Specialization.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-muted-foreground sm:text-xl">
            Rubber track pads, vibration mounts and solid tyres for heavy machinery. Supplied by
            Otronix International LLC and manufactured by Movil Rubtech India LLP. We are close to
            our customers.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/contact">
                Request a quote <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/products">View products</Link>
            </Button>
          </div>
        </motion.div>
      </Hero>

      <section aria-labelledby="featured-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Product range
            </h2>
            <p className="mt-3 max-w-2xl font-light text-muted-foreground">
              Seven product families for excavators, pavers, rollers, pile hammers, crushers and
              general machinery.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/products">
              View all products <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category, index) => (
            <li key={category.id}>
              <Reveal delay={(index % 4) * 0.06} className="h-full">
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
                  <span className="block p-4 sm:p-5">
                    <span className="block font-semibold">{category.name}</span>
                    <span className="mt-1.5 block text-xs text-muted-foreground sm:text-sm">
                      {category.description}
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="scroll-mt-8 border-y border-border bg-card"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Reveal>
            <h2 id="industries-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Industries we serve
            </h2>
            <p className="mt-3 max-w-2xl font-light text-muted-foreground">
              Wherever heavy machines move, vibrate or carry load.
            </p>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {industries.map(({ name, icon: Icon }, index) => (
              <li key={name}>
                <Reveal
                  delay={(index % 3) * 0.06}
                  className="flex h-full flex-col items-start gap-4 rounded-xl border border-border bg-secondary p-5 sm:flex-row sm:items-center"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0 text-sm font-medium sm:text-base">{name}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="why-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <Reveal>
          <h2 id="why-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why Otronix
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <Reveal
              key={title}
              delay={(index % 2) * 0.08}
              className="rounded-xl border border-border bg-card p-6"
            >
              <Icon aria-hidden="true" className="size-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="px-5 pb-20 sm:px-8">
        <Reveal className="mx-auto max-w-6xl">
          <Hero soft className="rounded-2xl border border-border">
            <div className="px-6 py-14 text-center sm:py-20">
              <h2 id="cta-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
                Tell us what your machines need
              </h2>
              <p className="mx-auto mt-3 max-w-xl font-light text-muted-foreground">
                Send your machine details and quantities and we will prepare a quote.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link to="/contact">
                  Request a quote <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Hero>
        </Reveal>
      </section>
    </>
  );
}
