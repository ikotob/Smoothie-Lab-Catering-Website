import { useState, useEffect } from 'react';
import { ShopProduct, ShopVariant } from "@workspace/api-client-react";

export type CartItem = {
  id: string;
  product: ShopProduct;
  variant: ShopVariant;
  quantity: number;
  attributes: { key: string; value: string }[];
};

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('sl_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('sl_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    setCart((prev) => {
      // Check if exact same product, variant, and attributes exist to merge quantity
      const existing = prev.find(i => 
        i.product.id === item.product.id && 
        i.variant.id === item.variant.id &&
        JSON.stringify(i.attributes) === JSON.stringify(item.attributes)
      );
      if (existing) {
        return prev.map(i => i.id === existing.id ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, { ...item, id: crypto.randomUUID() }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) => prev.map(i => {
      if (i.id === id) {
        const newQ = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQ };
      }
      return i;
    }));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => {
    return total + (parseFloat(item.variant.price.amount) * item.quantity);
  }, 0);

  return { cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal };
}
