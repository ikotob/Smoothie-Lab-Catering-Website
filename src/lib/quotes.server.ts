// Quote storage + owner notification email. Server-only.
//
// Flow: the quote is saved to D1 first (status 'pending'), then the email is
// attempted. The customer always sees success once the quote is saved. If the
// email fails, the row is marked 'failed' and the scheduled job in server.ts
// retries it (see retryUnsentQuoteEmails) — so a lead can't silently vanish.
import { bindings } from "./bindings.server";

const NOTIFY_EMAIL = "smoothielab24@gmail.com";

// Resend's shared sandbox sender: works with no domain setup, but can only
// deliver to the Resend account owner's own inbox (which NOTIFY_EMAIL is).
// Switch to e.g. "quotes@<your-domain>" once a domain is verified in Resend.
const FROM_ADDRESS = "Smoothie Lab Website <onboarding@resend.dev>";

// Give up retrying after this many total attempts (~2 hours at a 15-min cron).
const MAX_EMAIL_ATTEMPTS = 8;

export type QuoteInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: number;
  packageName: string;
  selections: string[];
  details: string;
  preferPhone: boolean;
};

type QuoteRow = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  event_date: string;
  guest_count: number;
  package_name: string;
  selections: string;
  details: string;
  prefer_phone: number;
  email_attempts: number;
};

export async function saveQuote(q: QuoteInput): Promise<number> {
  const { DB } = bindings();
  const row = await DB.prepare(
    `INSERT INTO quote_requests
       (first_name, last_name, email, phone, event_date, guest_count, package_name, selections, details, prefer_phone)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     RETURNING id`,
  )
    .bind(
      q.firstName,
      q.lastName,
      q.email,
      q.phone,
      q.eventDate,
      q.guestCount,
      q.packageName,
      JSON.stringify(q.selections),
      q.details,
      q.preferPhone ? 1 : 0,
    )
    .first<{ id: number }>();
  if (!row) throw new Error("Quote insert returned no id");
  return row.id;
}

/** Attempts the notification email for one saved quote and records the outcome. */
export async function sendQuoteEmail(id: number): Promise<boolean> {
  const { DB } = bindings();
  const row = await DB.prepare(`SELECT * FROM quote_requests WHERE id = ?`).bind(id).first<QuoteRow>();
  if (!row) return false;

  let ok = false;
  try {
    ok = await deliver(row);
  } catch (err) {
    console.error(`Quote #${id}: could not reach Resend`, err);
  }

  await DB.prepare(
    `UPDATE quote_requests SET email_status = ?, email_attempts = email_attempts + 1 WHERE id = ?`,
  )
    .bind(ok ? "sent" : "failed", id)
    .run();
  return ok;
}

/** Called by the scheduled (cron) handler: re-sends any notification that hasn't gone out. */
export async function retryUnsentQuoteEmails(): Promise<void> {
  const { DB } = bindings();
  const { results } = await DB.prepare(
    `SELECT id FROM quote_requests
      WHERE email_status != 'sent' AND email_attempts < ?
        AND created_at < datetime('now', '-2 minutes')
      ORDER BY id LIMIT 20`,
  )
    .bind(MAX_EMAIL_ATTEMPTS)
    .all<{ id: number }>();
  if (results.length) console.log(`Retrying ${results.length} unsent quote email(s)`);
  for (const { id } of results) {
    const ok = await sendQuoteEmail(id);
    console.log(`Quote #${id}: retry ${ok ? "sent" : "failed again"}`);
  }
}

async function deliver(q: QuoteRow): Promise<boolean> {
  const { RESEND_API_KEY } = bindings();
  if (!RESEND_API_KEY) {
    console.error(`Quote #${q.id}: RESEND_API_KEY is not set — email not sent`);
    return false;
  }

  const name = `${q.first_name} ${q.last_name}`.trim();
  const selections = parseSelections(q.selections);
  const selectionsText = selections.length ? selections.join(", ") : "No custom selections";
  const contactPref = q.prefer_phone
    ? `Prefers a phone call${q.phone ? ` (${q.phone})` : ""}`
    : "Email";
  const details = q.details || "No additional details provided";

  const fields: [string, string][] = [
    ["Request ID", String(q.id)],
    ["Name", name],
    ["Email", q.email],
    ["Phone", q.phone || "Not provided"],
    ["Event date", formatDate(q.event_date)],
    ["Guest count", String(q.guest_count)],
    ["Package", q.package_name],
    ["Selections", selectionsText],
    ["Contact preference", contactPref],
  ];

  const text = [
    "A new catering quote request was submitted.",
    "",
    ...fields.map(([k, v]) => `${k}: ${v}`),
    "",
    "Event details:",
    details,
  ].join("\n");

  const row = (k: string, v: string) =>
    `<tr><td style="padding:7px 12px 7px 0;font-weight:bold;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:7px 0">${v}</td></tr>`;
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.55;color:#173c29;max-width:640px;margin:auto">
      <div style="background:#185c38;color:#fff;padding:22px 26px;border-radius:16px 16px 0 0">
        <h1 style="font-size:24px;margin:0">New Smoothie Lab catering request</h1>
      </div>
      <div style="background:#fffaf0;border:1px solid #d9e4dc;border-top:0;padding:24px 26px;border-radius:0 0 16px 16px">
        <table style="width:100%;border-collapse:collapse">
          ${fields
            .map(([k, v]) => {
              if (k === "Email") return row(k, `<a href="mailto:${esc(v)}">${esc(v)}</a>`);
              if (k === "Phone" && q.phone) return row(k, `<a href="tel:${esc(q.phone)}">${esc(v)}</a>`);
              return row(k, esc(v));
            })
            .join("")}
        </table>
        <h2 style="font-size:17px;margin:22px 0 7px">Event details</h2>
        <p style="white-space:pre-wrap;margin:0">${esc(details)}</p>
      </div>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM_ADDRESS,
      to: [NOTIFY_EMAIL],
      reply_to: q.email,
      subject: `New catering request: ${name} — ${formatDate(q.event_date)}`,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error(`Quote #${q.id}: Resend rejected the email`, res.status, await res.text());
  }
  return res.ok;
}

function parseSelections(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}

/** "2026-12-14" → "Mon, Dec 14, 2026" (falls back to the raw string). */
function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
