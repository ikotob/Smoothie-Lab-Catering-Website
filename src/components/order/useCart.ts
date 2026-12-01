import * as React from "react";

import type { ShopProduct, ShopVariant } from "../../lib/api/shop.functions";

export type CartItem = {
  id: string;
  product: Pick<ShopProduct, "id" | "title" | "featuredImage">;
  variant: ShopVariant;
  quantity: number;
  attributes: { key: string; value: string }[];
};

const STORAGE_KEY = "sl_cart";

/** Cart state, persisted to localStorage so it survives a refresh. SSR-safe. */
export function useCart() {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [loaded, setLoaded] = React.useState(false);

  // Read the saved cart after mount (localStorage doesn't exist on the server).
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      // private mode / corrupt data — start empty
    }
    setLoaded(true);
  }, []);

  React.useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage unavailable — cart still works for this visit
    }
  }, [items, loaded]);

  const add = (item: Omit<CartItem, "id">) =>
    setItems((prev) => {
      const same = prev.find(
        (i) =>
          i.variant.id === item.variant.id &&
          JSON.stringify(i.attributes) === JSON.stringify(item.attributes),
      );
      if (same) {
        return prev.map((i) => (i.id === same.id ? { ...i, quantity: i.quantity + item.quantity } : i));
      }
      return [...prev, { ...item, id: crypto.randomUUID() }];
    });

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  const changeQuantity = (id: string, delta: number) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i)));

  const clear = () => setItems([]);

  const total = items.reduce((sum, i) => sum + parseFloat(i.variant.price.amount) * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return { items, add, remove, changeQuantity, clear, total, count };
}

export type Cart = ReturnType<typeof useCart>;

export function formatMoney(amount: number | string, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(Number(amount));
}
