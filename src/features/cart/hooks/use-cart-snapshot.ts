"use client";

import { useCartStore } from "../model/cart.store";
import { selectCartItemCount, selectCartTotal } from "../model/cart.selectors";

import { useCartHydrated } from "./use-cart-hydrated";

export function useCartSnapshot() {
  const isHydrated = useCartHydrated();

  const items = useCartStore((state) => state.items);

  const totalQuantity = useCartStore(selectCartItemCount);

  const subtotal = useCartStore(selectCartTotal);

  return {
    isHydrated,
    items,
    totalQuantity,
    subtotal,
  };
}
