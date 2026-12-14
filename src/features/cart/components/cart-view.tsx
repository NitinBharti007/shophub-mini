"use client";

import Link from "next/link";

import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";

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
      <div
        role="status"
        aria-label="Loading your cart"
        className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]"
      >
        <div className="space-y-4" aria-hidden="true">
          {Array.from({ length: 2 }, (_, index) => (
            <div
              key={index}
              className="flex gap-4 rounded-xl border bg-card p-4 motion-safe:animate-pulse"
            >
              <div className="size-20 shrink-0 rounded-lg bg-muted" />

              <div className="flex-1 space-y-3">
                <div className="h-5 w-3/4 rounded bg-muted" />

                <div className="h-4 w-1/2 rounded bg-muted" />

                <div className="h-10 w-28 rounded-lg bg-muted" />
              </div>
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="space-y-5 rounded-xl border bg-card p-5 motion-safe:animate-pulse"
        >
          <div className="h-6 w-36 rounded bg-muted" />

          <div className="h-4 w-full rounded bg-muted" />

          <div className="h-7 w-28 rounded bg-muted" />

          <div className="h-12 rounded-lg bg-muted" />
        </div>
      </div>
    );
  }

  // Empty state
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-xl border bg-card px-5 py-16 text-center sm:py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight">
            Your cart is empty
          </h2>

          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Browse our products and add something you like to your cart.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Browse products
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    );
  }

  // Success state
  return (
    <div className="space-y-5">
      {/* Cart toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{items.length}</span>{" "}
          {items.length === 1
            ? "product in your cart"
            : "products in your cart"}
        </p>

        <Link
          href="/products"
          className="inline-flex min-h-10 items-center gap-2 rounded-md px-2 text-sm font-medium text-primary transition-colors hover:bg-accent"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Continue shopping
        </Link>
      </div>

      {/* Main cart layout */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-3">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </div>

        <CartSummary />
      </div>
    </div>
  );
}
