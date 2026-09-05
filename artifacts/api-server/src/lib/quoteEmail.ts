import { ReplitConnectors } from "@replit/connectors-sdk";
import type { Quote } from "@workspace/db";

const notificationRecipient = "smoothielab24@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function displaySelections(selections: string[]): string {
  return selections.length > 0 ? selections.join(", ") : "No custom selections";
}

export async function sendQuoteNotification(quote: Quote): Promise<void> {
  const connectors = new ReplitConnectors();
  const subject = `New catering request: ${quote.name} — ${quote.eventDate}`;
  const selections = displaySelections(quote.selections);
  const contactPreference = quote.contactByPhone
    ? "Customer requested a phone call instead of email"
    : "Email";

  const text = [
    "A new catering quote request was submitted.",
    "",
    `Request ID: ${quote.id}`,
    `Name: ${quote.name}`,
    `Email: ${quote.email}`,
    `Event date: ${quote.eventDate}`,
    `Guest count: ${quote.guestCount}`,
    `Package: ${quote.packageName}`,
    `Selections: ${selections}`,
    `Contact preference: ${contactPreference}`,
    "",
    "Event details:",
    quote.eventDetails || "No additional details provided",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.55;color:#173c29;max-width:640px;margin:auto">
      <div style="background:#185c38;color:#fff;padding:22px 26px;border-radius:16px 16px 0 0">
        <h1 style="font-size:24px;margin:0">New Smoothie Lab catering request</h1>
      </div>
      <div style="background:#fffaf0;border:1px solid #d9e4dc;border-top:0;padding:24px 26px;border-radius:0 0 16px 16px">
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:7px 0;font-weight:bold">Request ID</td><td style="padding:7px 0">${quote.id}</td></tr>
          <tr><td style="padding:7px 0;font-weight:bold">Name</td><td style="padding:7px 0">${escapeHtml(quote.name)}</td></tr>
          <tr><td style="padding:7px 0;font-weight:bold">Email</td><td style="padding:7px 0"><a href="mailto:${escapeHtml(quote.email)}">${escapeHtml(quote.email)}</a></td></tr>
          <tr><td style="padding:7px 0;font-weight:bold">Event date</td><td style="padding:7px 0">${escapeHtml(quote.eventDate)}</td></tr>
          <tr><td style="padding:7px 0;font-weight:bold">Guest count</td><td style="padding:7px 0">${quote.guestCount}</td></tr>
          <tr><td style="padding:7px 0;font-weight:bold">Package</td><td style="padding:7px 0">${escapeHtml(quote.packageName)}</td></tr>
          <tr><td style="padding:7px 0;font-weight:bold">Selections</td><td style="padding:7px 0">${escapeHtml(selections)}</td></tr>
          <tr><td style="padding:7px 0;font-weight:bold">Contact preference</td><td style="padding:7px 0">${escapeHtml(contactPreference)}</td></tr>
        </table>
        <h2 style="font-size:17px;margin:22px 0 7px">Event details</h2>
        <p style="white-space:pre-wrap;margin:0">${escapeHtml(quote.eventDetails || "No additional details provided")}</p>
      </div>
    </div>
  `;

  const response = await connectors.proxy("resend", "/emails", {
    method: "POST",
    body: JSON.stringify({
      from: "Smoothie Lab Website <onboarding@resend.dev>",
      to: [notificationRecipient],
      reply_to: quote.email,
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend returned ${response.status}: ${details}`);
  }
}