// Page titles/descriptions for search engines and link previews.
// SITE_URL: set to the real domain once you have one (used for absolute
// og:image / canonical URLs). Until then link previews use relative paths.
export const SITE_URL = "";

// Online drink ordering (the /order page + Shopify checkout) is fully built
// but switched OFF until the business is ready to sell online. To turn it on:
// set this to true, set the Shopify settings (see CLAUDE.md), and redeploy.
export const ORDERING_ENABLED = false;

// Public contact details (footer + quote form).
export const CONTACT_EMAIL = "smoothielab24@gmail.com";
export const INSTAGRAM_HANDLE = "@smoothielab.ca";
export const INSTAGRAM_URL = "https://www.instagram.com/smoothielab.ca/";

export const SITE_META = {
  home: {
    title: "Smoothie Catering for Events | Smoothie Lab",
    description:
      "Whole fruits carved and blended live, a staffed smoothie bar, or chilled bottles dropped off ready to serve. Real fruit and no refined sugar, for weddings, corporate events and private parties across the GTA.",
  },
  order: {
    title: "Order Smoothies for Delivery | Smoothie Lab",
    description:
      "Customize and order freshly formulated Smoothie Lab drinks for local delivery, then complete secure payment through Shopify checkout.",
  },
};

export function pageHead(page: keyof typeof SITE_META, path: string) {
  const { title, description } = SITE_META[page];
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: SITE_URL ? [{ rel: "canonical", href: url }] : [],
  };
}
