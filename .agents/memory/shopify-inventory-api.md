---
name: Shopify inventory API changes
description: Non-obvious compatibility constraints encountered with recent Shopify Admin inventory mutations.
---

For Shopify Admin API 2026-04 catalog setup, treat inventory mutation templates as version-sensitive and verify the live schema when validation differs from reference examples. Inventory activation required field-level idempotency, and quantity writes required an explicit nullable comparison field.

**Why:** Reference templates lagged the live schema and three sequential catalog attempts failed until directive and input requirements were introspected.

**How to apply:** Before future inventory setup or migration work, query the relevant directive and input types through the authenticated Admin helper, keep idempotency keys stable, and stop on all top-level or nested Shopify errors.