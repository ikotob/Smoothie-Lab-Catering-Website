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
  steps: Step[];
};

export const PACKAGES: PackageDef[] = [
  {
    id: "full-experience",
    tone: "magenta",
    image: "/assets/full-experience.webp",
    imageAlt: "Fresh pineapple cups topped with colorful branded umbrellas",
    tag: "Most Popular",
    title: "The Full Experience",
    desc: "Our signature setup: whole pineapples and watermelons cored table-side, topped with your custom-branded umbrellas, plus branded coconuts on offer. It's a show and a snack.",
    features: [
      "Live pineapple & watermelon coring",
      "Custom-branded umbrellas",
      "Branded coconuts",
      "Best for weddings, brand activations, festivals",
    ],
    steps: [
      { type: "multi", prompt: "Which fruits would you like included?", options: ["Pineapple", "Watermelon", "Coconut"] },
      { type: "single", prompt: "Umbrella & coconut branding?", options: ["Custom branded", "No branding"] },
    ],
  },
  {
    id: "blend-bar",
    tone: "green",
    image: "/assets/blend-bar.webp",
    imageAlt: "Five colorful Smoothie Lab cups ready to serve",
    tag: "Fan Favorite",
    title: "On-Site Blend Bar",
    desc: "Our team sets up shop and blends smoothies to order, right in front of your guests. Real fruit, real fast — no pre-batching.",
    features: [
      "Blended fresh, to order",
      "Full staff + equipment on site",
      "Custom flavor menu available",
      "Best for corporate events, parties",
    ],
    steps: [
      { type: "multi", prompt: "Which flavors would you like?", options: FLAVOR_OPTIONS, allowCustomText: true },
      { type: "single", prompt: "Which cups should we use?", options: CUP_OPTIONS },
    ],
  },
  {
    id: "coolers",
    tone: "teal",
    image: "/assets/grab-go-coolers.webp",
    imageAlt: "Bottled Smoothie Lab juices chilling on ice",
    tag: "Low-Lift",
    title: "Grab & Go Coolers",
    desc: "We bottle it, chill it, and drop it off. No staff, no setup — just cold, fresh juice ready whenever your guests are.",
    features: [
      "Bottled juice, delivered cold",
      "No on-site staff required",
      "Great for offices, small gatherings",
      "Best for budget or self-serve events",
    ],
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
