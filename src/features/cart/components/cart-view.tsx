"use client";

import Link from "next/link";

import { useCartHydrated } from "../hooks/use-cart-hydrated";
import { useCartStore } from "../model/cart.store";
import { CartItemRow } from "./cart-item";
import { CartSummary } from "./cart-summary";

export function CartView() {
  const isHydrated = useCartHydrated();

  const items = useCartStore((state) => state.items);

  // Loading state
  if (!isHydrated) {
    return (
      <div role="status" className="py-16 text-center">
        Loading your cart...
      </div>
    );
  }

  // Empty state
  if (items.length === 0) {
    return (
      <div className="space-y-4 rounded-lg border p-12 text-center">
        <h2 className="text-xl font-semibold">Your cart is empty</h2>

        <p className="text-sm text-muted-foreground">
          Add products to start shopping.
        </p>

        <Link
          href="/products"
          className="inline-flex rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
        >
          Browse products
        </Link>
      </div>
    );
  }

  // Success state
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-4">
        {items.map((item) => (
          <CartItemRow key={item.productId} item={item} />
        ))}
      </div>

      <CartSummary />
    </div>
  );
}
