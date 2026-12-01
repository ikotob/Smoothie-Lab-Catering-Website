// Shopify Storefront API client. Server-only.
// Needs SHOPIFY_STORE_DOMAIN (e.g. "smoothie-lab.myshopify.com", a wrangler var)
// and SHOPIFY_STOREFRONT_TOKEN (a secret). The Storefront token is Shopify's
// buyer-facing token, but we still keep it server-side.
import { bindings } from "./bindings.server";

const STOREFRONT_API_VERSION = "2026-04";

export type ShopVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: { amount: string; currencyCode: string };
};

export type ShopProduct = {
  id: string;
  title: string;
  handle: string;
  description: string;
  featuredImage: { url: string; altText: string | null } | null;
  variants: ShopVariant[];
};

export async function storefront<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const { SHOPIFY_STORE_DOMAIN, SHOPIFY_STOREFRONT_TOKEN } = bindings();
  if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_TOKEN) {
    throw new Error("Shopify is not configured (SHOPIFY_STORE_DOMAIN / SHOPIFY_STOREFRONT_TOKEN)");
  }
  const res = await fetch(`https://${SHOPIFY_STORE_DOMAIN}/api/${STOREFRONT_API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) {
    throw new Error(`Shopify Storefront API returned ${res.status}: ${await res.text()}`);
  }
  const json = (await res.json()) as { data?: T; errors?: Array<{ message: string }> };
  if (json.errors?.length) {
    throw new Error(`Shopify Storefront API error: ${json.errors.map((e) => e.message).join("; ")}`);
  }
  if (!json.data) throw new Error("Shopify Storefront API returned no data");
  return json.data;
}

const PRODUCTS_QUERY = `#graphql
  query Products {
    products(first: 50, sortKey: TITLE) {
      nodes {
        id
        title
        handle
        description
        featuredImage { url altText }
        variants(first: 10) {
          nodes { id title availableForSale price { amount currencyCode } }
        }
      }
    }
  }
`;

export async function fetchProducts(): Promise<ShopProduct[]> {
  const data = await storefront<{
    products: { nodes: Array<Omit<ShopProduct, "variants"> & { variants: { nodes: ShopVariant[] } }> };
  }>(PRODUCTS_QUERY);
  return data.products.nodes.map((p) => ({
    ...p,
    // Shopify descriptions sometimes lose the space between sentences.
    description: p.description.replace(/\.(?=[A-Z])/g, ". "),
    variants: p.variants.nodes,
  }));
}

const CART_CREATE = `#graphql
  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart { checkoutUrl }
      userErrors { field message }
    }
  }
`;

export type CheckoutLine = {
  merchandiseId: string;
  quantity: number;
  attributes: { key: string; value: string }[];
};

export async function createCheckout(input: {
  lines: CheckoutLine[];
  email: string;
  deliveryDate: string;
  deliveryInstructions: string;
}): Promise<string> {
  const data = await storefront<{
    cartCreate: { cart: { checkoutUrl: string } | null; userErrors: Array<{ message: string }> };
  }>(CART_CREATE, {
    input: {
      lines: input.lines,
      buyerIdentity: { email: input.email },
      attributes: [
        { key: "Requested delivery date", value: input.deliveryDate },
        { key: "Delivery instructions", value: input.deliveryInstructions || "No special instructions" },
      ],
    },
  });
  const userError = data.cartCreate.userErrors[0];
  if (userError) throw new ShopUserError(userError.message);
  if (!data.cartCreate.cart?.checkoutUrl) throw new Error("Shopify did not return a checkout URL");
  return data.cartCreate.cart.checkoutUrl;
}

/** A problem with the customer's cart (shown to them), as opposed to an outage. */
export class ShopUserError extends Error {}
