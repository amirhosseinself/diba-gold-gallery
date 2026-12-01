"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Product } from "@/features/products/types";

type WishlistContextValue = {
  items: Product[];
  isWishlisted: (productId: string) => boolean;
  toggle: (product: Product) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const STORAGE_KEY = "diba_wishlist";

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  // Always start empty so the server and the first client render agree.
  const [items, setItems] = useState<Product[]>([]);
  const skipFirstPersist = useRef(true);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // Restoring persisted state after mount is the hydration-safe pattern.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems(parsed as Product[]);
      }
    } catch {
      // Corrupt storage is ignored; the wishlist simply starts empty.
    }
  }, []);

  useEffect(() => {
    // Skip the mount run so empty initial state cannot wipe persisted items.
    if (skipFirstPersist.current) {
      skipFirstPersist.current = false;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage might be unavailable; keep the in-memory wishlist.
    }
  }, [items]);

  const isWishlisted = useCallback(
    (productId: string) => items.some((product) => product.id === productId),
    [items]
  );

  const toggle = useCallback((product: Product) => {
    setItems((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    );
  }, []);

  const remove = useCallback((productId: string) => {
    setItems((prev) => prev.filter((product) => product.id !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, isWishlisted, toggle, remove, clear }),
    [items, isWishlisted, toggle, remove, clear]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
