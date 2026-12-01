// Cloudflare Worker entry point. Wraps TanStack Start's request handler with
// security headers + a friendly error page, and adds the scheduled (cron)
// handler that retries any quote notification emails that failed to send.
import "./lib/error-capture";

import handler from "@tanstack/react-start/server-entry";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { retryUnsentQuoteEmails } from "./lib/quotes.server";
import { applySecurityHeaders } from "./lib/security-headers.server";

function errorResponse() {
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// h3 turns in-handler throws into a generic JSON 500 ({"unhandled":true,...});
// swap those for the friendly HTML error page and log the real error.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) return response;
  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return errorResponse();
}

export default {
  async fetch(request: Request) {
    try {
      const response = await handler.fetch(request);
      return applySecurityHeaders(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return applySecurityHeaders(errorResponse());
    }
  },

  // Runs on the cron schedule in wrangler.jsonc ("triggers").
  async scheduled(_controller: unknown, _env: unknown, ctx: { waitUntil(p: Promise<unknown>): void }) {
    ctx.waitUntil(retryUnsentQuoteEmails());
  },
};
