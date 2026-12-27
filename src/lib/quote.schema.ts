import { z } from "zod";

import { productNames } from "@/data/catalog";

export const GENERAL_INQUIRY = "General inquiry";

export const PRODUCT_INTERESTS: readonly string[] = [...productNames, GENERAL_INQUIRY];

export type ProductInterest = string;

export const quoteRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name")
    .max(100, "Name must be under 100 characters"),
  company: z.string().trim().max(150, "Company must be under 150 characters"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(255, "Email must be under 255 characters"),
  phone: z
    .string()
    .trim()
    .max(40, "Phone must be under 40 characters")
    .regex(/^[0-9+()\-.\s]*$/, "Enter a valid phone number"),
  productInterest: z
    .string()
    .refine((value) => PRODUCT_INTERESTS.includes(value), "Choose a product"),
  message: z
    .string()
    .trim()
    .min(1, "Please tell us what you need")
    .max(2000, "Message must be under 2000 characters"),
  // Hidden field a person leaves empty.
  trap: z.string().max(200),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
