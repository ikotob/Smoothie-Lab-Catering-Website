import { Router, type IRouter } from "express";
import {
  CreateShopCheckoutBody,
  CreateShopCheckoutResponse,
  GetShopProductsResponse,
} from "@workspace/api-zod";
import { shopifyStorefrontRequest } from "../lib/shopifyStorefrontClient";

const router: IRouter = Router();

const PRODUCTS_QUERY = `#graphql
  query Products {
    products(first: 20, sortKey: TITLE) {
      nodes {
        id
        title
        handle
        description
        featuredImage { url altText }
        variants(first: 10) {
          nodes {
            id
            title
            availableForSale
            price { amount currencyCode }
          }
        }
      }
    }
  }
`;

const CART_CREATE = `#graphql
  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart { id checkoutUrl }
      userErrors { field message }
    }
  }
`;

router.get("/shop/products", async (req, res): Promise<void> => {
  try {
    const data = await shopifyStorefrontRequest<{
      products: {
        nodes: Array<Record<string, unknown> & {
          variants: { nodes: unknown[] };
        }>;
      };
    }>(PRODUCTS_QUERY);
    const products = data.products.nodes.map((product) => ({
      ...product,
      description:
        typeof product.description === "string"
          ? product.description.replace(/\.Made/g, ". Made")
          : product.description,
      variants: product.variants.nodes,
    }));
    res.json(GetShopProductsResponse.parse(products));
  } catch (error) {
    req.log.error({ err: error }, "Failed to load Shopify products");
    res.status(502).json({ error: "The drink menu is temporarily unavailable." });
  }
});

router.post("/shop/checkout", async (req, res): Promise<void> => {
  const parsed = CreateShopCheckoutBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const { lines, email, deliveryDate, deliveryInstructions } = parsed.data;
    const data = await shopifyStorefrontRequest<{
      cartCreate: {
        cart: { checkoutUrl: string } | null;
        userErrors: Array<{ message: string }>;
      };
    }>(CART_CREATE, {
      input: {
        lines,
        buyerIdentity: { email },
        attributes: [
          { key: "Requested delivery date", value: deliveryDate },
          {
            key: "Delivery instructions",
            value: deliveryInstructions || "No special instructions",
          },
        ],
      },
    });

    const shopifyError = data.cartCreate.userErrors[0];
    if (shopifyError) {
      res.status(400).json({ error: shopifyError.message });
      return;
    }

    if (!data.cartCreate.cart?.checkoutUrl) {
      throw new Error("Shopify did not return a checkout URL");
    }

    const checkoutUrl = new URL(data.cartCreate.cart.checkoutUrl);
    if (process.env.NODE_ENV !== "production") {
      checkoutUrl.searchParams.set("channel", "online_store");
    }

    res.status(201).json(
      CreateShopCheckoutResponse.parse({ checkoutUrl: checkoutUrl.toString() }),
    );
  } catch (error) {
    req.log.error({ err: error }, "Failed to create Shopify checkout");
    res.status(502).json({ error: "Checkout is temporarily unavailable." });
  }
});

export default router;