"use client";

import { useCartHydrated } from "../hooks/use-cart-hydrated";
import { selectCartItemCount } from "../model/cart.selectors";
import { useCartStore } from "../model/cart.store";

export function CartCount() {
  const isHydrated = useCartHydrated();

  const count = useCartStore(selectCartItemCount);

  return (
    <span
      aria-live="polite"
      aria-atomic="true"
      className="inline-flex items-center gap-2 text-sm font-medium"
    >
      Cart
      <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground">
        {isHydrated ? count : "…"}
      </span>
    </span>
  );
}
