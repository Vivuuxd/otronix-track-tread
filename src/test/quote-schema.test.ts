import { describe, expect, it } from "vitest";

import { quoteRequestSchema } from "@/lib/quote.schema";

const valid = {
  name: "Jane Doe",
  company: "Acme Paving",
  email: "jane@acme.com",
  phone: "+1 512 555 0100",
  productInterest: "Bolt-On Excavator Track Pad",
  message: "Need pads for two pavers.",
  trap: "",
};

describe("quote request rules", () => {
  it("accepts a complete inquiry, with company and phone optional", () => {
    expect(quoteRequestSchema.safeParse(valid).success).toBe(true);
    expect(quoteRequestSchema.safeParse({ ...valid, company: "", phone: "" }).success).toBe(true);
  });

  it("rejects a missing name, a bad email, an unknown product and an empty message", () => {
    expect(quoteRequestSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(quoteRequestSchema.safeParse({ ...valid, email: "jane@" }).success).toBe(false);
    expect(quoteRequestSchema.safeParse({ ...valid, productInterest: "Tyres" }).success).toBe(
      false,
    );
    expect(quoteRequestSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
});
