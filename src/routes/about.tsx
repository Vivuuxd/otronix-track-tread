import { createFileRoute, Link } from "@tanstack/react-router";
import { Factory, Lightbulb, MapPin, ShieldCheck, Target } from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";
import { contact, images } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About Us — Otronix | Rubber Track Pads & Anti-Vibration Solutions",
      "Otronix International LLC is the US arm of Movil Rubtech India LLP, manufacturer of rubber track pads and anti-vibration products for heavy machinery.",
    ),
  }),
  component: About,
});

const values = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    text: "Parts that keep working shift after shift, and a supplier that does what it says.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "A new manufacturing approach, always looking for a better way to deliver value.",
  },
  {
    icon: Target,
    title: "Specialization",
    text: "A tight focus on rubber products for heavy machinery, nothing else.",
  },
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="We are close to our customers."
        subtitle="Otronix brings rubber track pads and anti-vibration products for heavy machinery to customers across the United States."
      />

      <section
        aria-labelledby="story-heading"
        className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2"
      >
        <Reveal>
          <h2 id="story-heading" className="text-3xl font-bold tracking-tight">
            Our story
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Otronix International LLC was set up to serve US customers directly. We supply rubber
              track pads for pavers and excavators, compector pads, paver tyres and crusher mounts.
            </p>
            <p>
              We follow a new manufacturing approach focused on value. For us, value means customer
              satisfaction through quality and service.
            </p>
            <p>
              Our office in Austin, Texas keeps us close to the people who run the machines, so
              questions and orders are handled in your market.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <img
            src={images.earthMoving}
            alt="Excavators and bulldozers working on an earth-moving site, seen from above"
            className="aspect-4/3 w-full rounded-xl border border-border object-cover"
          />
        </Reveal>
      </section>

      <section aria-labelledby="relationship-heading" className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <Reveal>
            <Badge variant="outline">Manufactured by Movil Rubtech India LLP</Badge>
            <h2 id="relationship-heading" className="mt-5 text-3xl font-bold tracking-tight">
              Otronix and Movil Rubtech
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Otronix International LLC is the US arm of Movil Rubtech India LLP, based in
              Ahmedabad, Gujarat, India. Movil Rubtech manufactures every product we sell. Otronix
              is the brand and the team that supplies them to customers in the United States.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Reveal className="rounded-xl border border-border bg-secondary p-6">
              <h3 className="font-semibold">Otronix International LLC</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                US sales and customer service, based in Austin, Texas.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="rounded-xl border border-border bg-secondary p-6">
              <h3 className="font-semibold">Movil Rubtech India LLP</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Parent company and manufacturer, based in Ahmedabad, Gujarat, India.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <Reveal>
          <h2 id="values-heading" className="text-3xl font-bold tracking-tight">
            Our values
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, index) => (
            <Reveal
              key={title}
              delay={index * 0.08}
              className="rounded-xl border border-border bg-card p-6"
            >
              <Icon aria-hidden="true" className="size-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="factory-heading"
        className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-2"
      >
        <Reveal>
          <img
            src={images.factory}
            alt="Industrial production line inside a factory hall"
            loading="lazy"
            className="aspect-4/3 w-full rounded-xl border border-border object-cover"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Factory aria-hidden="true" className="size-6 text-primary" />
          <h2 id="factory-heading" className="mt-4 text-3xl font-bold tracking-tight">
            The factory
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Our products are manufactured by Movil Rubtech India LLP at its factory in Vatva GIDC,
            Ahmedabad.
          </p>
          <address className="mt-5 flex gap-3 text-sm not-italic">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              {contact.india.factoryLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </address>
          <Button asChild className="mt-7">
            <Link to="/contact">Request a quote</Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
