import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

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
import { PRODUCT_INTERESTS, quoteRequestSchema } from "@/lib/quote.schema";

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

type QuoteFormProps = {
  /** Product preselected in the "Product interest" field. */
  product?: string;
  title?: string;
};

export function QuoteForm({ product, title = "Inquiry form" }: QuoteFormProps) {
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

  return (
    <>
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
            {title}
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
    </>
  );
}
