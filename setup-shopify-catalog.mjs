import { execFileSync } from "node:child_process";

const products = [
  ["Mango Glow", "Golden mango blended bright and smooth.", "10.00"],
  ["Strawberry Banana", "A creamy classic with ripe strawberries and banana.", "10.00"],
  ["Matcha Energy", "Earthy matcha balanced with fruit and a clean finish.", "11.00"],
  ["Salted Almond Butter", "Rich almond butter with a subtle salty finish.", "11.00"],
  ["Avocado Date", "Creamy avocado naturally sweetened with dates.", "11.00"],
];

function admin(query, variables = {}) {
  const output = execFileSync(
    "node",
    ["shopify-admin-api.mjs", JSON.stringify({ query, variables })],
    { encoding: "utf8" },
  );
  const payload = JSON.parse(output);
  if (payload.errors?.length) throw new Error(JSON.stringify(payload.errors));
  return payload.data;
}

const setupContext = admin(`query SetupContext {
  locations(first: 1) { nodes { id name } }
  publications(first: 20) { nodes { id name } }
}`);
const locationId = setupContext.locations.nodes[0]?.id;
const publicationId =
  setupContext.publications.nodes.find((item) => item.name === "Replit")?.id;

if (!locationId || !publicationId) {
  throw new Error("Shopify location or Replit publication is unavailable");
}

for (const [title, description, price] of products) {
  const handle = title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/(^-|-$)/g, "");
  const existing = admin(
    `query Existing($query: String!) {
      products(first: 1, query: $query) {
        nodes { id title handle variants(first: 1) { nodes { id inventoryItem { id } } } }
      }
    }`,
    { query: `handle:${handle}` },
  ).products.nodes[0];

  const product = existing ?? admin(
    `mutation Create($product: ProductCreateInput!) {
      productCreate(product: $product) {
        product { id title handle }
        userErrors { field message }
      }
    }`,
    {
      product: {
        title,
        handle,
        descriptionHtml: `<p>${description}</p><p>Made fresh by Smoothie Lab.</p>`,
        productType: "Smoothie",
        vendor: "Smoothie Lab",
        status: "ACTIVE",
      },
    },
  ).productCreate.product;

  const variant = existing?.variants.nodes[0] ?? admin(
    `query Variants($id: ID!) {
      product(id: $id) {
        variants(first: 1) { nodes { id inventoryItem { id } } }
      }
    }`,
    { id: product.id },
  ).product.variants.nodes[0];

  admin(
    `mutation Price($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
      productVariantsBulkUpdate(productId: $productId, variants: $variants) {
        productVariants { id price }
        userErrors { field message }
      }
    }`,
    { productId: product.id, variants: [{ id: variant.id, price }] },
  );

  admin(
    `mutation Track($id: ID!, $input: InventoryItemInput!) {
      inventoryItemUpdate(id: $id, input: $input) {
        inventoryItem { id tracked }
        userErrors { field message }
      }
    }`,
    { id: variant.inventoryItem.id, input: { tracked: true } },
  );

  admin(
    `mutation Activate($inventoryItemId: ID!, $locationId: ID!, $key: String!) {
      inventoryActivate(inventoryItemId: $inventoryItemId, locationId: $locationId) @idempotent(key: $key) {
        inventoryLevel { id }
        userErrors { field message }
      }
    }`,
    { inventoryItemId: variant.inventoryItem.id, locationId, key: `activate-${handle}` },
  );

  admin(
    `mutation Quantity($input: InventorySetQuantitiesInput!, $key: String!) {
      inventorySetQuantities(input: $input) @idempotent(key: $key) {
        inventoryAdjustmentGroup { id }
        userErrors { field message }
      }
    }`,
    {
      input: {
        name: "available",
        reason: "correction",
        quantities: [{ inventoryItemId: variant.inventoryItem.id, locationId, quantity: 250, changeFromQuantity: null }],
      },
      key: `quantity-${handle}`,
    },
  );

  admin(
    `mutation Publish($productId: ID!, $publicationId: ID!) {
      publishablePublish(id: $productId, input: [{ publicationId: $publicationId }]) {
        publishable { publishedOnPublication(publicationId: $publicationId) }
        userErrors { field message }
      }
    }`,
    { productId: product.id, publicationId },
  );

  process.stdout.write(`Configured ${title}\n`);
}