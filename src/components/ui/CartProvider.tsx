"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Phase 1 cart.
 *
 * Deliberately thin: it holds ids and quantities only, so nothing about
 * pricing lives on the client. In Phase 3 this provider keeps its API and
 * moves its persistence to the Cart/CartItem tables, with prices always
 * recalculated on the server at checkout.
 */
export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  add: (line: Omit<CartLine, "quantity"> & { quantity?: number }) => void;
  remove: (variantId: string) => void;
  ready: boolean;
}

const STORAGE_KEY = "oreo.cart.v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) setLines(parsed as CartLine[]);
      }
    } catch {
      // A corrupt cart should never break the storefront — start empty.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private browsing / quota. The session cart still works in memory.
    }
  }, [lines, ready]);

  const add = useCallback<CartContextValue["add"]>((line) => {
    setLines((current) => {
      const existing = current.find((l) => l.variantId === line.variantId);
      const quantity = line.quantity ?? 1;
      if (existing) {
        return current.map((l) =>
          l.variantId === line.variantId
            ? { ...l, quantity: Math.min(l.quantity + quantity, 99) }
            : l,
        );
      }
      return [...current, { ...line, quantity }];
    });
  }, []);

  const remove = useCallback((variantId: string) => {
    setLines((current) => current.filter((l) => l.variantId !== variantId));
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((total, l) => total + l.quantity, 0),
      add,
      remove,
      ready,
    }),
    [lines, add, remove, ready],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
