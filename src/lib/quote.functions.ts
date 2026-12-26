import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { quoteRequestSchema } from "./quote.schema";

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => quoteRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { name, company, email, phone, productInterest, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("quote_requests").insert({
      id,
      name,
      company,
      email,
      phone,
      product_interest: productInterest,
      message,
    });
    if (error) {
      console.error("quote request insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New Otronix quote request",
        text: [
          `Name: ${name}`,
          `Company: ${company || "-"}`,
          `Email: ${email}`,
          `Phone: ${phone || "-"}`,
          `Product interest: ${productInterest}`,
          "",
          message,
        ].join("\n"),
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `quote-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
