"use client";

import { formatCurrency } from "@/shared/utils/format-currency";

import { selectCartItemCount, selectCartTotal } from "../model/cart.selectors";

import { useCartStore } from "../model/cart.store";

export function CartSummary() {
  const totalQuantity = useCartStore(selectCartItemCount);

  const subtotal = useCartStore(selectCartTotal);

  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <aside className="space-y-5 rounded-lg border bg-card p-5 lg:sticky lg:top-24">
      <h2 className="text-xl font-semibold">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Total items</span>

          <span className="font-medium">{totalQuantity}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Subtotal</span>

          <span className="font-medium">{formatCurrency(subtotal)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t pt-4">
        <span className="font-semibold">Cart total</span>

        <span className="text-xl font-bold">{formatCurrency(subtotal)}</span>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          disabled
          className="w-full rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          Proceed to checkout
        </button>

        <button
          type="button"
          disabled={totalQuantity === 0}
          onClick={clearCart}
          className="w-full rounded-md border border-destructive px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
        >
          Clear cart
        </button>
      </div>
    </aside>
  );
}
