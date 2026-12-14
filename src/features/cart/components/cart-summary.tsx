"use client";

import { ArrowRight, ReceiptText, Trash2 } from "lucide-react";

import { formatCurrency } from "@/shared/utils/format-currency";

import { selectCartItemCount, selectCartTotal } from "../model/cart.selectors";

import { useCartStore } from "../model/cart.store";
import { Button } from "@/shared/components/ui/button";

export function CartSummary() {
  const totalQuantity = useCartStore(selectCartItemCount);

  const subtotal = useCartStore(selectCartTotal);

  const clearCart = useCartStore((state) => state.clearCart);

  return (
    <aside className="space-y-5 rounded-xl border bg-card p-5 lg:sticky lg:top-24">
      {/* Summary heading */}
      <div className="flex items-center gap-2.5">
        <ReceiptText
          size={21}
          strokeWidth={1.8}
          className="text-muted-foreground"
          aria-hidden="true"
        />

        <h2 className="text-lg font-semibold tracking-tight">Order Summary</h2>
      </div>

      {/* Total quantity */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Total items</span>

        <span className="font-medium tabular-nums">{totalQuantity}</span>
      </div>

      {/* Subtotal */}
      <div className="flex items-center justify-between gap-3 border-t pt-4">
        <span className="font-semibold">Subtotal</span>

        <span className="text-2xl font-bold tracking-tight tabular-nums">
          {formatCurrency(subtotal)}
        </span>
      </div>

      {/* Checkout action */}
      <div className="space-y-2">
        <button
          type="button"
          disabled
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          Proceed to checkout
          <ArrowRight size={18} aria-hidden="true" />
        </button>

        <p className="text-center text-xs text-muted-foreground">
          Checkout is coming in the next module.
        </p>
      </div>

      {/* Clear cart action */}
      <Button
        variant="destructive-outline"
        disabled={totalQuantity === 0}
        onClick={clearCart}
        className="w-full"
      >
        <Trash2 size={16} aria-hidden="true" />
        Clear cart
      </Button>
    </aside>
  );
}
