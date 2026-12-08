"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { CartItem } from "../../lib/cart";
import { subtotalOf } from "../../lib/cart";

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: CartItem) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "shoeraluze-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage hanya ada di client
      if (saved) setItems(JSON.parse(saved) as CartItem[]);
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const add = (item: CartItem) => {
    setItems((current) => {
      const found = current.find((entry) => entry.slug === item.slug);
      if (found) {
        return current.map((entry) =>
          entry.slug === item.slug ? { ...entry, qty: entry.qty + item.qty } : entry,
        );
      }
      return [...current, item];
    });
  };

  const setQty = (slug: string, qty: number) => {
    setItems((current) =>
      current
        .map((entry) => (entry.slug === slug ? { ...entry, qty } : entry))
        .filter((entry) => entry.qty > 0),
    );
  };

  const remove = (slug: string) => {
    setItems((current) => current.filter((entry) => entry.slug !== slug));
  };

  const clear = () => setItems([]);

  return (
    <CartContext.Provider
      value={{
        items,
        count: items.reduce((sum, item) => sum + item.qty, 0),
        subtotal: subtotalOf(items),
        add,
        setQty,
        remove,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
