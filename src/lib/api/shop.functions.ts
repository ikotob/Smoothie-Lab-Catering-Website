import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { createCheckout, fetchProducts, ShopUserError, type ShopProduct } from "../shop.server";

export type { ShopProduct, ShopVariant } from "../shop.server";

/** Drink menu for the Order page. Returns null when Shopify is unreachable/unconfigured. */
export const getShopProducts = createServerFn({ method: "GET" }).handler(
  async (): Promise<ShopProduct[] | null> => {
    try {
      return await fetchProducts();
    } catch (err) {
      console.error("Failed to load Shopify products", err);
      return null;
    }
  },
);

const checkoutInput = z.object({
  lines: z
    .array(
      z.object({
        merchandiseId: z.string().min(1).max(200),
        quantity: z.number().int().min(1).max(500),
        attributes: z.array(z.object({ key: z.string().max(100), value: z.string().max(1000) })).max(20),
      }),
    )
    .min(1, "Your cart is empty")
    .max(100),
  email: z.string().trim().email("Enter a valid email").max(200),
  deliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a delivery date"),
  deliveryInstructions: z.string().max(1000).default(""),
});

export const createShopCheckout = createServerFn({ method: "POST" })
  .validator(checkoutInput)
  .handler(async ({ data }): Promise<{ ok: true; checkoutUrl: string } | { ok: false; error: string }> => {
    try {
      return { ok: true, checkoutUrl: await createCheckout(data) };
    } catch (err) {
      if (err instanceof ShopUserError) return { ok: false, error: err.message };
      console.error("Failed to create Shopify checkout", err);
      return { ok: false, error: "Checkout is temporarily unavailable. Please try again in a moment." };
    }
  });
