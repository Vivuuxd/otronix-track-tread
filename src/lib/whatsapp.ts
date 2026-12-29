import { contact } from "@/lib/site-data";

export type WhatsAppEnquiry = { product?: string; url?: string; context?: string };

/** Message a visitor sends from a WhatsApp button; written in English for the sales team. */
export function enquiryMessage({ product, url, context }: WhatsAppEnquiry): string {
  return [
    product
      ? `Hello Otronix, I would like to enquire about: ${product}`
      : "Hello Otronix, I have an enquiry.",
    context,
    url ? `Page: ${url}` : undefined,
  ]
    .filter(Boolean)
    .join("\n");
}

export function whatsappUrl(enquiry: WhatsAppEnquiry): string {
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(enquiryMessage(enquiry))}`;
}
