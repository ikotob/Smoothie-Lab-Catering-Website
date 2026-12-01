# Smoothie Lab Catering

Website for Smoothie Lab Catering: event catering packages, a quote request form, and
online drink ordering through Shopify.

- **Hosting:** Cloudflare Workers (free plan)
- **Database:** Cloudflare D1 (stores every quote request)
- **Email:** Resend (sends new quote requests to the business inbox)
- **Payments:** Shopify checkout

## Run it on your computer

Requires [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install
cp .dev.vars.example .dev.vars   # then fill in the keys
npm run db:migrate:local
npm run dev
```

Open http://localhost:5173.

## Publish changes

```sh
npm run deploy
```

See [CLAUDE.md](CLAUDE.md) for how everything fits together.
