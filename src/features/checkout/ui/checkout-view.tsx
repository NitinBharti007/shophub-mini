"use client";

import Link from "next/link";
import Image from "next/image";

import { ArrowLeft, ArrowRight, ReceiptText, ShoppingBag } from "lucide-react";

import { useCartSnapshot } from "@/features/cart";

import { formatCurrency } from "@/shared/utils/format-currency";

import { CheckoutForm } from "./checkout-form";

export function CheckoutView() {
  const { isHydrated, items, totalQuantity, subtotal } = useCartSnapshot();

  // Loading State

  if (!isHydrated) {
    return (
      <div
        role="status"
        aria-label="Loading checkout"
        className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"
      >
        <div className="space-y-5 rounded-xl border bg-card p-6 motion-safe:animate-pulse">
          <div className="h-6 w-48 rounded bg-muted" />

          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="space-y-2">
              <div className="h-4 w-28 rounded bg-muted" />
              <div className="h-11 rounded-lg bg-muted" />
            </div>
          ))}
        </div>

        <div className="space-y-5 rounded-xl border bg-card p-5 motion-safe:animate-pulse">
          <div className="h-6 w-40 rounded bg-muted" />

          <div className="h-20 rounded-lg bg-muted" />

          <div className="h-20 rounded-lg bg-muted" />

          <div className="h-8 w-32 rounded bg-muted" />
        </div>
      </div>
    );
  }

  // Empty State

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-xl border bg-card px-6 py-16 text-center sm:py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold">Your cart is empty</h2>

          <p className="max-w-sm text-sm text-muted-foreground">
            Add products to your cart before checking out.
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

  // Checkout State

  return (
    <div className="space-y-6">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to cart
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* Checkout Form */}

        <div className="min-w-0 rounded-xl border bg-card p-5 sm:p-6">
          <CheckoutForm
            estimatedTotal={subtotal}
            items={items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
            }))}
          />
        </div>

        {/* Order Summary */}

        <aside className="space-y-5 rounded-xl border bg-card p-5 lg:sticky lg:top-24">
          <div className="flex items-center gap-2.5">
            <ReceiptText
              size={21}
              strokeWidth={1.8}
              className="text-muted-foreground"
              aria-hidden="true"
            />

            <h2 className="text-lg font-semibold tracking-tight">
              Order Summary
            </h2>
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex items-start gap-3 border-b pb-4"
              >
                {/* Product Image */}

                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                {/* Product Details */}

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-sm font-medium">{item.name}</p>

                  <p className="text-xs text-muted-foreground">
                    Quantity: {item.quantity}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {formatCurrency(item.price)} each
                  </p>
                </div>

                {/* Line Total */}

                <p className="shrink-0 text-sm font-semibold tabular-nums">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          {/* Pricing Summary */}

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total items</span>

              <span className="font-medium tabular-nums">{totalQuantity}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>

              <span className="font-medium tabular-nums">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>

              <span className="font-medium text-green-600">Free</span>
            </div>
          </div>

          {/* Estimated Total */}

          <div className="flex items-center justify-between gap-3 border-t pt-4">
            <span className="font-semibold">Estimated total</span>

            <span className="text-2xl font-bold tracking-tight tabular-nums">
              {formatCurrency(subtotal)}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Final prices and stock will be verified by the server before your
            order is placed.
          </p>

          <Link
            href="/cart"
            className="block text-center text-sm font-medium text-primary hover:underline"
          >
            Edit cart
          </Link>
        </aside>
      </div>
    </div>
  );
}
