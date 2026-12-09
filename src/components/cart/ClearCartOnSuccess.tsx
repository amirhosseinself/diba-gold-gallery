"use client";

import { useEffect } from "react";
import { useCart } from "@/components/providers/CartProvider";

export function ClearCartOnSuccess() {
  const { clear, count } = useCart();

  useEffect(() => {
    if (count > 0) clear();
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
