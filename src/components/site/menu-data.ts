// The Smoothie Lab catering menu: the ONE place to add, rename or remove a drink.
// Used by the "Our menu" section, the package pop-ups and the quote form.
// Source: the owner's Catering_Menu.pdf (Dec 2026).

export type MenuItem = {
  name: string;
  ingredients: string;
  nutFree?: boolean;
  glutenFree?: boolean;
  note?: string;
};

/** Bottled or blended live at the Formula Bar. Every smoothie uses oat milk (contains gluten). */
export const SMOOTHIES: MenuItem[] = [
  { name: "Mango Bliss", ingredients: "Mango, Oat Milk", nutFree: true },
  { name: "Strawbana", ingredients: "Strawberry, Banana, Oat Milk", nutFree: true },
  { name: "Fruit Cocktail", ingredients: "Mango, Strawberry, Banana, Oat Milk", nutFree: true },
  {
    name: "Salted Almond Butter",
    ingredients: "Banana, Dates, Almond Butter, Himalayan Salt, Cocoa Powder, Oat Milk",
  },
  { name: "Apple Pie", ingredients: "Apple, Banana, Cinnamon, Maple Syrup, Oat Milk", nutFree: true },
  {
    name: "Carrot Cake",
    ingredients: "Carrot, Banana, Dates, Cinnamon, Ground Nutmeg, Vanilla Extract, Salt, Oat Milk",
    nutFree: true,
  },
  { name: "Peanut Butter", ingredients: "Banana, Peanut Butter, Salt, Maple Syrup, Oat Milk" },
  {
    name: "Pumpkin Pie",
    ingredients: "Pumpkin Purée, Pumpkin Spice, Banana, Vanilla Extract, Maple Syrup, Salt, Oat Milk",
    nutFree: true,
  },
];

/** Cold-pressed, bottled only (Bottled Drop-Off). */
export const JUICES: MenuItem[] = [
  { name: "Deep Restore", ingredients: "Beets, Orange", nutFree: true, glutenFree: true },
  {
    name: "Green Recovery",
    ingredients: "Celery, Cucumber, Pineapple, Green Apple, Spinach, Lemon",
    nutFree: true,
    glutenFree: true,
  },
  { name: "Green Kick", ingredients: "Celery, Green Apple, Parsley, Lemon, Ginger", nutFree: true, glutenFree: true },
  { name: "Pineapple Spark", ingredients: "Pineapple, Apple, Ginger, Lime", nutFree: true, glutenFree: true },
  { name: "Orange Glow", ingredients: "Carrot, Orange, Apple, Ginger", nutFree: true, glutenFree: true },
  { name: "Berry Vibe", ingredients: "Blackberries, Apple, Lime", nutFree: true, glutenFree: true },
];

/** Fresh-cut fruit, served on site (The Fruit Experience). */
export const FRUITS: MenuItem[] = [
  { name: "Pineapple", ingredients: "Carved and blended live, served in the fruit", nutFree: true, glutenFree: true },
  {
    name: "Mini watermelon",
    ingredients: "Carved and blended live, served in the fruit",
    nutFree: true,
    glutenFree: true,
    note: "Seasonal",
  },
];

const BY_NAME = new Map([...SMOOTHIES, ...JUICES, ...FRUITS].map((item) => [item.name, item]));

/** Menu details for a selectable option, if it's a menu item. */
export function menuItem(name: string): MenuItem | undefined {
  return BY_NAME.get(name);
}

export const names = (items: MenuItem[]) => items.map((i) => i.name);
