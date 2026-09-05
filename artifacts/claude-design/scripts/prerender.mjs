import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDir = join(import.meta.dirname, "..", "dist", "public");
const homeHtml = await readFile(join(outputDir, "index.html"), "utf8");

const orderTitle = "Order Smoothies for Delivery | Smoothie Lab";
const orderDescription =
  "Customize and order freshly formulated Smoothie Lab drinks for local delivery, then complete secure payment through Shopify checkout.";
const orderUrl = "https://smoothielab.replit.app/order";

const orderHtml = homeHtml
  .replaceAll("Smoothie Catering for Events | Smoothie Lab", orderTitle)
  .replaceAll(
    "Book fresh smoothie and juice catering for weddings, corporate events, festivals, and parties with live blending and custom-branded fruit.",
    orderDescription,
  )
  .replace(
    '<link rel="canonical" href="https://smoothielab.replit.app/"',
    `<link rel="canonical" href="${orderUrl}"`,
  )
  .replace(
    '<meta property="og:url" content="https://smoothielab.replit.app/"',
    `<meta property="og:url" content="${orderUrl}"`,
  )
  .replace(
    /<div id="root">[\s\S]*?<\/div>\s*<\/body>/,
    `<div id="root">
      <main>
        <h1>Order smoothies for local delivery</h1>
        <p>Customize Smoothie Lab drinks, choose quantities and boosts, and complete secure payment through Shopify checkout.</p>
        <nav><a href="/">Explore smoothie catering</a> <a href="/order">Order smoothies for delivery</a></nav>
      </main>
    </div>
    </body>`,
  );

await mkdir(join(outputDir, "order"), { recursive: true });
await writeFile(join(outputDir, "order", "index.html"), orderHtml);