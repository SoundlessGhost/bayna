"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartOptions = Record<string, string> | null;

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  image: string;
  options: CartOptions;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  hydrated: boolean;
  count: number;
  subtotal: number;
  add: (item: CartItem) => void;
  remove: (slug: string, options: CartOptions) => void;
  setQty: (slug: string, options: CartOptions, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartState | null>(null);

const STORAGE_KEY = "bayna_cart_v1";
const MAX_QTY = 20;

function optionsKey(options: CartOptions): string {
  if (!options) return "";
  return Object.keys(options)
    .sort()
    .map((k) => `${k}:${options[k]}`)
    .join("|");
}
const lineId = (slug: string, options: CartOptions) =>
  `${slug}__${optionsKey(options)}`;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore quota/unavailable
    }
  }, [items, hydrated]);

  const add = useCallback((item: CartItem) => {
    setItems((prev) => {
      const id = lineId(item.slug, item.options);
      const idx = prev.findIndex((p) => lineId(p.slug, p.options) === id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(MAX_QTY, next[idx].quantity + item.quantity),
        };
        return next;
      }
      return [...prev, { ...item, quantity: Math.min(MAX_QTY, item.quantity) }];
    });
  }, []);

  const remove = useCallback((slug: string, options: CartOptions) => {
    setItems((prev) =>
      prev.filter((p) => lineId(p.slug, p.options) !== lineId(slug, options)),
    );
  }, []);

  const setQty = useCallback(
    (slug: string, options: CartOptions, qty: number) => {
      setItems((prev) =>
        prev.map((p) =>
          lineId(p.slug, p.options) === lineId(slug, options)
            ? { ...p, quantity: Math.max(1, Math.min(MAX_QTY, qty)) }
            : p,
        ),
      );
    },
    [],
  );

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => items.reduce((n, i) => n + i.quantity, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((s, i) => s + i.price * i.quantity, 0),
    [items],
  );

  const value = useMemo<CartState>(
    () => ({ items, hydrated, count, subtotal, add, remove, setQty, clear }),
    [items, hydrated, count, subtotal, add, remove, setQty, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}
