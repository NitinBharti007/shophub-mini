"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { useCartSnapshot } from "@/features/cart";
import { formatCurrency } from "@/shared/utils/format-currency";

import { CheckoutForm } from "./checkout-form";

export function CheckoutView() {
  const { isHydrated, items, totalQuantity, subtotal } = useCartSnapshot();

  // Loading state

  if (!isHydrated) {
    return (
      <div role="status" className="rounded-xl border bg-card p-8 text-center">
        Loading your checkout...
      </div>
    );
  }

  // Empty state

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card px-6 py-16 text-center">
        <ShoppingBag
          size={48}
          className="text-muted-foreground"
          aria-hidden="true"
        />

        <h2 className="text-xl font-semibold">Your cart is empty</h2>

        <p className="text-sm text-muted-foreground">
          Add products to your cart before checking out.
        </p>

        <Link
          href="/products"
          className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
        >
          Browse products
        </Link>
      </div>
    );
  }

  // Success state

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      {/* Checkout Form */}

      <div className="min-w-0 rounded-xl border bg-card p-5 sm:p-6">
        <CheckoutForm />
      </div>

      {/* Order Summary */}

      <aside className="space-y-5 rounded-xl border bg-card p-5 lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold">Order Summary</h2>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex items-start justify-between gap-3 border-b pb-4"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium">{item.name}</p>

                <p className="text-xs text-muted-foreground">
                  Quantity: {item.quantity}
                </p>

                <p className="text-xs text-muted-foreground">
                  {formatCurrency(item.price)} each
                </p>
              </div>

              <p className="shrink-0 text-sm font-semibold">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total items</span>
            <span>{totalQuantity}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>

            <span>{formatCurrency(subtotal)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>

            <span className="font-medium text-green-600">Free</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t pt-4">
          <span className="font-semibold">Estimated total</span>

          <span className="text-2xl font-bold">{formatCurrency(subtotal)}</span>
        </div>

        <p className="text-xs text-muted-foreground">
          Final prices and stock will be verified before the order is placed.
        </p>

        <Link
          href="/cart"
          className="block text-center text-sm font-medium text-primary hover:underline"
        >
          Edit cart
        </Link>
      </aside>
    </div>
  );
}
