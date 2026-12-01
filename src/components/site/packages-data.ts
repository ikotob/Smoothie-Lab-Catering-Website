// Shared package catalog — used by both the Packages section (the full
// step-by-step customization dialog) and the QuoteForm's nested package
// dropdown, so the two never drift out of sync.

export const FLAVOR_OPTIONS = [
  "Mango",
  "Strawberry Banana",
  "Matcha",
  "Salted Almond Butter",
  "Avocado Date",
  "Custom (request entry)",
];
export const CUP_OPTIONS = ["Smoothie Lab branded cups", "Customer branded cups (sticker)"];

export type Step =
  | { type: "multi"; prompt: string; options: string[]; allowCustomText?: boolean }
  | { type: "single"; prompt: string; options: string[] };

export type PackageDef = {
  id: string;
  tone: "magenta" | "green" | "teal";
  image: string;
  imageAlt: string;
  tag: string;
  title: string;
  desc: string;
  features: string[];
  /** Starting price + minimum, shown under the features. */
  price: string;
  steps: Step[];
};

export const PACKAGES: PackageDef[] = [
  {
    id: "full-experience",
    tone: "magenta",
    image: "/assets/full-experience.webp",
    imageAlt: "Fresh pineapple cups topped with colorful branded umbrellas",
    tag: "Premium",
    title: "The Fruit Experience",
    desc: "Our showpiece. Whole pineapples and mini watermelons carved and blended live in front of your guests, then served right back in the fruit.",
    features: [
      "Served in a whole pineapple or mini watermelon",
      "Live carving attendant and styled display",
      "Optional custom toppers with your logo or names",
      "Best for weddings, galas and VIP moments",
    ],
    price: "From $1,070 · 50-guest minimum",
    steps: [
      { type: "multi", prompt: "Which fruits would you like included?", options: ["Pineapple", "Mini watermelon"] },
      { type: "single", prompt: "Custom toppers with your logo or names?", options: ["Yes, add custom toppers", "No toppers"] },
    ],
  },
  {
    id: "blend-bar",
    tone: "green",
    image: "/assets/blend-bar.webp",
    imageAlt: "Five colorful Smoothie Lab cups ready to serve",
    tag: "Fan Favorite",
    title: "The Formula Bar",
    desc: "Our team sets up shop and blends smoothies to order, right in front of your guests. Real fruit, real fast.",
    features: [
      "Blended fresh, to order",
      "Full staff + equipment on site",
      "Custom flavor menu available",
      "Best for corporate events, parties",
    ],
    price: "From $650 · up to 300 guests",
    steps: [
      { type: "multi", prompt: "Which flavors would you like?", options: FLAVOR_OPTIONS, allowCustomText: true },
      { type: "single", prompt: "Which cups should we use?", options: CUP_OPTIONS },
    ],
  },
  {
    id: "bottle-drop-off",
    tone: "teal",
    image: "/assets/bottle-drop-off.webp",
    imageAlt: "Bottled Smoothie Lab juices chilling on ice",
    tag: "Low-Lift",
    title: "Bottled Drop-Off",
    desc: "12oz labelled bottles of smoothies and cold-pressed juice, delivered chilled and ready to hand out. Our simplest, most affordable option.",
    features: [
      "Any juice or smoothie on the menu",
      "Add a host on site to serve and clean up",
      "Recurring office programs available",
      "Best for meetings, offices and conferences",
    ],
    price: "From $8.25/bottle · 30-bottle minimum",
    steps: [
      { type: "multi", prompt: "Which flavors would you like?", options: FLAVOR_OPTIONS, allowCustomText: true },
      { type: "single", prompt: "Which cups/bottles should we use?", options: CUP_OPTIONS },
    ],
  },
];

// Per-package option groups for the quote form's nested package dropdown
// (package name -> its own steps, each kept separate — never flattened —
// so a "which fruits" multi-select step never gets mixed together with a
// mutually-exclusive "branding" single-select step).
export const PACKAGE_OPTION_GROUPS = PACKAGES.map((pkg) => ({
  id: pkg.id,
  title: pkg.title,
  steps: pkg.steps,
}));

export const NOT_SURE_OPTION = "Not sure yet";
export const CUSTOM_FLAVOR_OPTION = "Custom (request entry)";
