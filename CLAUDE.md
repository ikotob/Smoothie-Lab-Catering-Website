# Smoothie Lab Catering — website

Marketing + ordering site for Smoothie Lab Catering (smoothie/juice event catering).
Hosted on **Cloudflare Workers** (free plan), database is **Cloudflare D1**.
Live: https://smoothie-lab-catering.smoothie-lab-catering.workers.dev (no custom domain yet;
when one is added, also set `SITE_URL` in `src/site-meta.ts`).

History: originally two separate builds. The design came from a Higgsfield build;
the features (Order page / Shopify cart, stricter quote form, HTML email) came from a
Replit build. Both were merged here (Dec 2026) and `main` is now the Cloudflare site. The old
Replit code is still in git history (up to commit 755adab).

## Commands

```sh
npm install                 # first time (npm ≥11 needs esbuild/workerd approved — already in package.json "allowScripts")
npm run db:migrate:local    # create/update the local database
npm run dev                 # http://localhost:5173 — runs in Cloudflare's real runtime (workerd), local D1
npm run typecheck
npm run build
npm run deploy              # build + `wrangler deploy` (needs `npx wrangler login` once)
npm run db:migrate:remote   # apply new migrations to the production database
```

Local secrets go in `.dev.vars` (git-ignored; copy `.dev.vars.example`).
Production secrets: `npx wrangler secret put RESEND_API_KEY` / `SHOPIFY_STOREFRONT_TOKEN`.
`SHOPIFY_STORE_DOMAIN` (e.g. `xxx.myshopify.com`) is a plain var in `wrangler.jsonc`.

Manually trigger the email-retry cron while `npm run dev` runs:
`curl "http://localhost:5173/cdn-cgi/handler/scheduled?cron=*/15+*+*+*+*"`

## Stack & layout

React 19 + TanStack Start (server-rendered) + Vite, deployed as one Cloudflare Worker.

- `src/server.ts` — **the Worker entry** (`wrangler.jsonc` `main`). Wraps TanStack's
  handler with security headers + friendly 500 page, and exports `scheduled()` (cron).
  Do not set `tanstackStart({ server: { entry } })` — that would make TanStack's
  server-entry resolve back to this file (circular).
- `src/start.ts` — request middleware: error page + CSRF protection for server functions.
- `src/routes/` — `index.tsx` (home), `order.tsx` (Shopify menu, loaded server-side),
  `robots[.]txt.ts`, `sitemap[.]xml.ts`, `__root.tsx` (head/fonts/404/error).
- `src/components/site/` — homepage sections + `ui.tsx` (design-system primitives:
  Button, Badge, Dialog, Checkbox, Radio, Input, TextArea, Tag).
  `packages-data.ts` is the single catalog used by both the package dialogs and the quote form.
  `menu-data.ts` is the drink menu (smoothies, cold-pressed juices, fruits + ingredients and
  nut-free/gluten-free flags), from the owner's Catering_Menu.pdf. It feeds the "Our menu"
  section, the package pop-ups and the quote form. Edit drinks there only. Free-text requests
  are saved in selections as "Custom: ...". Single-fruit juices are intentionally NOT listed
  (owner's choice; customers type them in). No phone numbers on the site (owner's choice), so
  don't publish the menu PDF, which contains them.
- `src/components/order/` — Order page (menu, drink builder dialog, cart panel) + `useCart` (localStorage).
- `src/lib/api/*.functions.ts` — TanStack server functions called from the browser (zod-validated).
- `src/lib/*.server.ts` — server-only logic: `quotes.server.ts` (D1 + Resend email + retry),
  `shop.server.ts` (Shopify Storefront API), `bindings.server.ts` (env access).
- `src/styles.css` — brand tokens (colors, type, spacing) + the few CSS classes that need
  media queries. Components mostly use inline styles referencing these CSS variables.
- `src/site-meta.ts` — page titles/descriptions; set `SITE_URL` once there's a real domain.
- `migrations/` — D1 SQL migrations. Keep them additive (production data lives there).
- `public/assets/` — images/video, served as static files.

## Online ordering is switched OFF (on purpose)

The Order page + Shopify checkout are fully built but disabled: `ORDERING_ENABLED = false`
in `src/site-meta.ts` hides the header link, redirects `/order` → `/`, and drops it from the
sitemap. The owner is holding off on selling online. To launch it:
1. Shopify admin → install the **Headless** sales channel → create a storefront → copy its
   **public** Storefront API token; publish the drink products to that Headless channel.
2. Set `SHOPIFY_STORE_DOMAIN` (`xxx.myshopify.com`) in `wrangler.jsonc` and
   `npx wrangler secret put SHOPIFY_STOREFRONT_TOKEN` (+ same in `.dev.vars` for local).
3. Flip `ORDERING_ENABLED` to `true`, test locally, `npm run deploy`.
Note: the Shopify store connected to Claude's Shopify connector is a *different* store
("GlowPup") — don't use it for this site.

## How the quote form works (important)

1. Browser validates (required date ≥ today, guest count ≥ 1, phone required if
   "prefer a phone call" is ticked). Server re-validates the same rules (`quote.functions.ts`).
2. The quote is **saved to D1 first** (`email_status = 'pending'`), then the notification
   email is sent via Resend to smoothielab24@gmail.com. The customer always sees success
   once it's saved.
3. If the email fails, the row is marked `failed`; the cron (every 15 min, `wrangler.jsonc`
   `triggers`) retries rows older than 2 min, up to 8 attempts.
4. Sender is Resend's sandbox `onboarding@resend.dev`, which can only deliver to the Resend
   account owner's inbox. To send from a real address, verify a domain in Resend and change
   `FROM_ADDRESS` in `quotes.server.ts`.

To see quotes: `npx wrangler d1 execute smoothie-lab-db --remote --command "SELECT * FROM quote_requests ORDER BY id DESC LIMIT 20"`

## Conventions / gotchas

- Code must be **SSR-safe**: no `window`/`document`/`localStorage` at module top level or
  during render — only inside effects/handlers.
- Fonts (Anton, Poppins) load via `<link>` tags in `__root.tsx`, NOT a CSS `@import`
  (Vite's CSS bundling silently drops a nested Google Fonts `@import`).
- Horizontal page padding uses `var(--section-px)` (48px desktop → 18px phone); keep using it.
- Hero video: `hero-1080.mp4` (desktop, 1920x1080, ~4.3 MB) + `hero-mobile.mp4` (phones ≤720px,
  centre crop 864x1080, ~2.3 MB), both from the owner's original `Downloads\Smoothielab.mp4`
  via ffmpeg `-an -c:v libx264 -preset slow -crf 24 -movflags +faststart`. Keep media small.
  Cloudflare's static asset limit is 25 MiB per file.
- Shopify product descriptions/prices come live from Shopify; drink customization options
  (liquid base, sweetness, boosts) are hard-coded in `src/components/order/Order.tsx`.
- `@cloudflare/workers-types` major version must match what `wrangler` expects (peer dep).
- The local database copy is keyed by `database_id`; if that ever changes, rerun
  `npm run db:migrate:local` (symptom: "D1_ERROR: no such table" locally).
- Production D1: `smoothie-lab-db`, id `825a223d-a788-4f9b-be09-769feada61ef`.
