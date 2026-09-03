# Threat Model

## Project Overview

Smoothie Lab is primarily a public marketing website built with React/Vite. A separate Express 5 API exposes health and quote endpoints backed by PostgreSQL through Drizzle ORM. The current deployment collector reports that the project is not deployed, but the API and web artifacts are production candidates.

## Assets

- **Quote records** — user-submitted quote content stored in PostgreSQL; integrity and availability matter, and content may contain personal information depending on use.
- **Database credentials and data** — `DATABASE_URL` grants direct database access and must remain server-side.
- **Service availability** — public API and marketing content should resist inexpensive abuse and resource exhaustion.
- **Public site integrity** — browser-delivered content must not execute attacker-controlled script or expose privileged credentials.

## Trust Boundaries

- **Public browser/client to Express API** — request bodies, headers, and identifiers are untrusted. The server must validate input and independently enforce authentication/authorization for any non-public data or mutation.
- **Express API to PostgreSQL** — the API has database credentials. Queries must be parameterized and returned records limited to the intended public or authenticated scope.
- **Build environment to browser bundle** — all Vite-delivered code and configuration is public; secrets must never be embedded in client assets.
- **Preview tooling to production** — `artifacts/mockup-sandbox` is development-only and must not become production-reachable.

## Scan Anchors

- Production API entry points: `artifacts/api-server/src/index.ts`, `artifacts/api-server/src/app.ts`, and `artifacts/api-server/src/routes/`.
- Public web entry point: `artifacts/claude-design/src/main.tsx` and `App.tsx`.
- Data contracts/storage: `lib/api-spec/openapi.yaml`, `lib/api-zod/`, and `lib/db/src/`.
- Public surface: health and quote API routes currently have no authentication middleware; assess them according to intended data sensitivity.
- No authenticated or admin surface is currently implemented.
- Ignore `artifacts/mockup-sandbox` unless deployment configuration proves it reachable in production.

## Threat Categories

### Spoofing and Elevation of Privilege

There is currently no user identity system. Any future private quote, account, or administrative operation must establish a trusted server-side subject and authorize the exact action and object; UI restrictions are insufficient.

### Tampering

Public quote creation accepts untrusted JSON. Input must conform to strict server-side schemas, database writes must remain parameterized, and fields controlling ownership or privileges must never be mass-assigned from clients.

### Information Disclosure

Quote listing may disclose every stored record. It must remain explicitly public by product design or gain authentication and per-owner/tenant scoping before sensitive submissions are collected. Database errors, connection strings, and secrets must not reach responses or browser bundles.

### Denial of Service

Public JSON parsing and quote read/write endpoints can be called anonymously. Production must enforce appropriate request-size, rate, and operational limits based on expected traffic, especially before accepting high-volume user submissions.

### Cross-Site Scripting

Stored quote text must be rendered as text by all consumers. Any future HTML rendering must use context-appropriate sanitization; generated client bundles must not contain privileged credentials.
