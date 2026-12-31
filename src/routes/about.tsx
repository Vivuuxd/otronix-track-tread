import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Building2,
  Check,
  FlaskConical,
  Globe2,
  Hammer,
  Handshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";

import { PageHeader } from "@/components/site/page-header";
import { ProductPhoto } from "@/components/site/product-photo";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { customPartPhotos, officePhoto } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { contact, industries } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: pageMeta(
      "About Us — Otronix International LLC",
      "Otronix International LLC supplies rubber-to-metal bonded industrial products made by its manufacturing partner, Movil Rubtech India LLP, in Ahmedabad, India.",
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
    text: "A tight focus on rubber-to-metal bonded products for heavy machinery.",
  },
];

const capabilities = [
  {
    icon: Hammer,
    title: "Manufacturing",
    items: ["Transfer moulding machines", "Compression moulding machines", "Mixing mill"],
  },
  {
    icon: Wrench,
    title: "In-house facilities",
    items: ["Lathe machine", "Welding machine", "Painting booth"],
  },
  {
    icon: FlaskConical,
    title: "Testing",
    items: [
      "Hardness",
      "Specific gravity",
      "Tensile strength",
      "Elongation %",
      "Compression set",
      "Load tester",
    ],
  },
];

const qualityPolicy = [
  "Meet customer requirements and satisfaction by providing services on time, every time.",
  "Manufacture high-quality products that are fit to use and durable.",
  "Maintain high standards in the quality management system through employee motivation and participation, and improve the system continually.",
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="We are close to our customers."
        subtitle="Otronix International LLC supplies rubber-to-metal bonded products for heavy machinery, made by its Indian manufacturing partner, Movil Rubtech India LLP."
      />

      <section
        aria-labelledby="overview-heading"
        className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2"
      >
        <Reveal>
          <h2 id="overview-heading" className="text-3xl font-bold tracking-tight">
            Company overview
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Otronix is an industrial products business serving equipment owners, dealers and OEMs.
              Our range covers excavator and paver track pads, vibrating roller pads, piling and
              crusher mounts, anti-vibration mounts and solid paver tyres.
            </p>
            <p>
              We follow a new manufacturing approach focused on value. For us, value means customer
              satisfaction through quality and service.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <figure>
            <img
              src={officePhoto}
              alt="Glass office building where Otronix International LLC has its office, seen from above"
              width={1000}
              height={750}
              fetchPriority="high"
              className="aspect-4/3 w-full rounded-xl border border-border object-cover"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              The Otronix International LLC office building.
            </figcaption>
          </figure>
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
              Otronix International LLC works with Movil Rubtech India LLP, its manufacturing
              partner in Ahmedabad, Gujarat, India. Movil Rubtech manufactures every product in our
              catalogue. Otronix handles enquiries, quotations and customer service. Our office is a
              sales office, not a factory.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Reveal className="rounded-xl border border-border bg-secondary p-6">
              <Building2 aria-hidden="true" className="size-6 text-primary" />
              <h3 className="mt-4 font-semibold">Otronix International LLC</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Sales, quotations and customer service for international customers.
              </p>
              <address className="mt-4 flex gap-3 text-sm not-italic">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  {contact.usa.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </address>
            </Reveal>
            <Reveal delay={0.08} className="rounded-xl border border-border bg-secondary p-6">
              <Handshake aria-hidden="true" className="size-6 text-primary" />
              <h3 className="mt-4 font-semibold">Movil Rubtech India LLP</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Manufacturer and exporter of rubber-to-metal bonded products.
              </p>
              <address className="mt-4 flex gap-3 text-sm not-italic">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  {contact.india.factoryLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </address>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="manufacturing-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Reveal>
            <h2 id="manufacturing-heading" className="text-3xl font-bold tracking-tight">
              Manufacturing in India
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Movil Rubtech India LLP manufactures at its facility in the Vatva industrial area of
                Ahmedabad, Gujarat. Its expertise is rubber-to-metal bonding: track pads,
                anti-vibration mounts, crusher mounts, piling mounts and paver tyres.
              </p>
              <p>
                Products are made from natural rubber or PU rubber. Each product is tested in the
                company's own testing laboratory, and Movil Rubtech describes itself as an ISO
                9001:2015 company.
              </p>
              <p>
                Where a standard part does not fit, mounts can be designed and developed to a
                customer's requirement.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-3">
            {customPartPhotos.map((photo) => (
              <ProductPhoto
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                className="aspect-square rounded-xl border border-border"
              />
            ))}
          </Reveal>
        </div>

        <h3 className="mt-14 text-xl font-semibold tracking-tight">
          Manufacturing and testing capabilities
        </h3>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {capabilities.map(({ icon: Icon, title, items }, index) => (
            <Reveal
              key={title}
              delay={index * 0.08}
              className="rounded-xl border border-border bg-card p-6"
            >
              <Icon aria-hidden="true" className="size-6 text-primary" />
              <h4 className="mt-4 font-semibold">{title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="quality-heading" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <h2 id="quality-heading" className="text-3xl font-bold tracking-tight">
              Quality commitment
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The quality policy of our manufacturing partner sets out three commitments.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {qualityPolicy.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid gap-4">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal
                key={title}
                delay={index * 0.08}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border border-border bg-secondary p-5"
              >
                <Icon aria-hidden="true" className="size-6 text-primary" />
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="industries-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8"
      >
        <Reveal>
          <h2 id="industries-heading" className="text-3xl font-bold tracking-tight">
            Industries served
          </h2>
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {industries.map(({ name, icon: Icon }) => (
            <li
              key={name}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border bg-card p-4"
            >
              <Icon aria-hidden="true" className="size-5 text-primary" />
              <span className="text-sm font-medium">{name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="support-heading" className="px-5 pb-20 sm:px-8">
        <Reveal className="mx-auto max-w-6xl rounded-2xl border border-border bg-card p-8 sm:p-12">
          <Globe2 aria-hidden="true" className="size-7 text-primary" />
          <h2 id="support-heading" className="mt-4 text-3xl font-bold tracking-tight">
            Global customer support
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Send us your machine make and model or a part number, and we will confirm fitment and
            prepare a quotation. Our office in Austin, Texas handles your enquiry, and application
            engineers at the manufacturing partner are available to advise on selecting the right
            mount.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/contact">Request a quote</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/products">View products</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
