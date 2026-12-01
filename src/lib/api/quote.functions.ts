import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { saveQuote, sendQuoteEmail } from "../quotes.server";

/** Today's date as YYYY-MM-DD, offset back a day so no customer timezone is ever rejected. */
function earliestAllowedDate(): string {
  return new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

const quoteInput = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: z.string().trim().max(30).default(""),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Pick an event date")
    .refine((d) => d >= earliestAllowedDate(), "Event date can't be in the past"),
  guestCount: z.coerce.number().int().min(1, "Guest count must be at least 1").max(100000),
  packageName: z.string().trim().min(1).max(200),
  selections: z.array(z.string().max(200)).max(50).default([]),
  details: z.string().max(4000).default(""),
  preferPhone: z.boolean().default(false),
}).refine((q) => !q.preferPhone || q.phone.length >= 7, {
  message: "Add a phone number so we can call you",
  path: ["phone"],
});

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .validator(quoteInput)
  .handler(async ({ data }) => {
    // Save first — once this succeeds the lead is safe, whatever happens to email.
    let id: number;
    try {
      id = await saveQuote(data);
    } catch (err) {
      // The customer sees an error (and our email address) — log why, loudly.
      console.error("QUOTE NOT SAVED — database error", err, { email: data.email });
      throw err;
    }
    // Best effort; a failure is recorded and retried by the scheduled job.
    await sendQuoteEmail(id);
    return { ok: true as const, id };
  });
