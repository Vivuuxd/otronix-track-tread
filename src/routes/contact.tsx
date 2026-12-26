import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, ExternalLink, Factory, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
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
import { Textarea } from "@/components/ui/textarea";
import { submitQuoteRequest } from "@/lib/quote.functions";
import { PRODUCT_INTERESTS, quoteRequestSchema, type ProductInterest } from "@/lib/quote.schema";
import { pageMeta } from "@/lib/seo";
import { contact } from "@/lib/site-data";

function isProductInterest(value: unknown): value is ProductInterest {
  return typeof value === "string" && PRODUCT_INTERESTS.some((option) => option === value);
}

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { product?: ProductInterest } => {
    const product = search["product"];
    return isProductInterest(product) ? { product } : {};
  },
  head: () => ({
    meta: pageMeta(
      "Contact — Otronix | Rubber Track Pads & Anti-Vibration Solutions",
      "Request a quote from Otronix International LLC in Austin, Texas, or reach our parent company Movil Rubtech India LLP in Ahmedabad.",
    ),
  }),
  component: Contact,
});

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
  trap: string;
};
type FieldName = keyof Fields;

const linkClass =
  "rounded-sm text-foreground outline-hidden hover:text-primary focus-visible:ring-2 focus-visible:ring-ring";

function Contact() {
  const { product } = Route.useSearch();
  const submit = useServerFn(submitQuoteRequest);
  const [fields, setFields] = useState<Fields>({
    name: "",
    company: "",
    email: "",
    phone: "",
    productInterest: product ?? "",
    message: "",
    trap: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
      } else {
        toast.error("We couldn't send your inquiry. Please try again.");
      }
    },
    onError: () => toast.error("We couldn't send your inquiry. Please try again."),
  });

  const set = (name: FieldName, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = quoteRequestSchema.safeParse(fields);
    if (!parsed.success) {
      const next: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in fields && !next[key as FieldName]) {
          next[key as FieldName] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    mutation.mutate({ data: parsed.data });
  };

  const fieldProps = (name: FieldName) => ({
    id: name,
    name,
    value: fields[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const error = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-error`} role="alert" className="text-xs text-destructive-foreground">
        <span className="rounded-sm bg-destructive px-1.5 py-0.5">{errors[name]}</span>
      </p>
    ) : null;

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
          {sent ? (
            <div role="status" className="flex flex-col items-start gap-4 py-8">
              <CheckCircle2 aria-hidden="true" className="size-10 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight">Inquiry received</h2>
              <p className="text-sm text-muted-foreground">
                Thank you. We have your details and will get back to you by email.
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  setSent(false);
                  setFields((current) => ({ ...current, message: "" }));
                }}
              >
                Send another inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-labelledby="form-heading">
              <h2 id="form-heading" className="text-2xl font-bold tracking-tight">
                Inquiry form
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    {...fieldProps("name")}
                    autoComplete="name"
                    maxLength={100}
                    required
                    onChange={(event) => set("name", event.target.value)}
                  />
                  {error("name")}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    {...fieldProps("company")}
                    autoComplete="organization"
                    maxLength={150}
                    onChange={(event) => set("company", event.target.value)}
                  />
                  {error("company")}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    {...fieldProps("email")}
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    required
                    onChange={(event) => set("email", event.target.value)}
                  />
                  {error("email")}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    {...fieldProps("phone")}
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    onChange={(event) => set("phone", event.target.value)}
                  />
                  {error("phone")}
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="productInterest">Product interest</Label>
                  <Select
                    value={fields.productInterest}
                    onValueChange={(value) => set("productInterest", value)}
                  >
                    <SelectTrigger
                      id="productInterest"
                      aria-invalid={errors.productInterest ? true : undefined}
                      aria-describedby={errors.productInterest ? "productInterest-error" : undefined}
                    >
                      <SelectValue placeholder="Choose a product" />
                    </SelectTrigger>
                    <SelectContent>
                      {PRODUCT_INTERESTS.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {error("productInterest")}
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    {...fieldProps("message")}
                    rows={5}
                    maxLength={2000}
                    required
                    onChange={(event) => set("message", event.target.value)}
                  />
                  {error("message")}
                </div>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.trap}
                    onChange={(event) => set("trap", event.target.value)}
                  />
                </div>
              </div>
              <Button type="submit" size="lg" className="mt-7" disabled={mutation.isPending}>
                {mutation.isPending ? "Sending…" : "Send inquiry"}
              </Button>
            </form>
          )}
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
            <h2 className="text-lg font-semibold">India — parent company</h2>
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
