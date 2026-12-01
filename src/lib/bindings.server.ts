// Server-only access to the Worker's Cloudflare bindings and secrets
// (configured in wrangler.jsonc; secrets via `wrangler secret put` / .dev.vars).
import { env } from "cloudflare:workers";
import type { D1Database } from "@cloudflare/workers-types";

export type AppEnv = {
  DB: D1Database;
  RESEND_API_KEY?: string;
  SHOPIFY_STORE_DOMAIN?: string;
  SHOPIFY_STOREFRONT_TOKEN?: string;
};

export function bindings(): AppEnv {
  return env as unknown as AppEnv;
}
