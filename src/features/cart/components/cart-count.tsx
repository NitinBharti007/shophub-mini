"use client";

import { ShoppingCart } from "lucide-react";

import { useCartHydrated } from "../hooks/use-cart-hydrated";
import { selectCartItemCount } from "../model/cart.selectors";
import { useCartStore } from "../model/cart.store";

export function CartCount() {
  const isHydrated = useCartHydrated();

  const count = useCartStore(selectCartItemCount);

  return (
    <span className="inline-flex items-center gap-2">
      <ShoppingCart size={19} strokeWidth={1.8} aria-hidden="true" />

      <span className="sr-only sm:not-sr-only">Cart</span>

      <span
        aria-live="polite"
        aria-atomic="true"
        className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold tabular-nums text-primary-foreground"
      >
        {isHydrated ? count : "…"}

        <span className="sr-only"> items</span>
      </span>
    </span>
  );
}
