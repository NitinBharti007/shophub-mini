"use client";

import Image from "next/image";

import { Minus, Plus, Trash2 } from "lucide-react";

import { formatCurrency } from "@/shared/utils/format-currency";

import { useCartStore } from "../model/cart.store";

import type { CartItem } from "../model/cart.types";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);

  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

  const removeItem = useCartStore((state) => state.removeItem);

  const isMinimumQuantity = item.quantity <= 1;

  const isStockLimitReached = item.quantity >= item.stock;

  const subtotal = item.price * item.quantity;

  const quantityButtonClassName =
    "inline-flex size-10 items-center justify-center transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <article className="grid grid-cols-[72px_minmax(0,1fr)] items-start gap-3 rounded-xl border bg-card p-3 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:gap-4 sm:p-4">
      {/* Product image */}
      <div className="aspect-square overflow-hidden rounded-lg border bg-muted">
        <Image
          src={item.imageUrl}
          alt={item.name}
          width={96}
          height={96}
          sizes="(min-width: 640px) 96px, 72px"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Product details */}
      <div className="min-w-0 space-y-3">
        <div className="space-y-1">
          <h2 className="break-words text-sm font-semibold leading-snug sm:text-base">
            {item.name}
          </h2>

          <p className="text-sm tabular-nums text-muted-foreground">
            {formatCurrency(item.price)} per unit
          </p>

          <p className="text-xs text-muted-foreground">
            {item.stock} units available
          </p>
        </div>

        {/* Quantity controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-lg border bg-background">
            <button
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
              disabled={isMinimumQuantity}
              onClick={() => decreaseQuantity(item.productId)}
              className={`${quantityButtonClassName} rounded-l-lg`}
            >
              <Minus size={16} aria-hidden="true" />
            </button>

            <span
              aria-live="polite"
              aria-atomic="true"
              className="inline-flex h-10 min-w-10 items-center justify-center border-x px-2 text-sm font-semibold tabular-nums"
            >
              {item.quantity}
            </span>

            <button
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
              disabled={isStockLimitReached}
              onClick={() => increaseQuantity(item.productId)}
              className={`${quantityButtonClassName} rounded-r-lg`}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Remove action */}
          <button
            type="button"
            aria-label={`Remove ${item.name} from cart`}
            onClick={() => removeItem(item.productId)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10 sm:text-sm"
          >
            <Trash2 size={15} aria-hidden="true" />
            Remove
          </button>
        </div>

        {/* Stock feedback */}
        {isStockLimitReached && (
          <p role="status" className="text-xs text-warning">
            Stock limit reached
          </p>
        )}
      </div>

      {/* Item subtotal */}
      <div className="col-span-2 flex items-center justify-between border-t pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:justify-start sm:border-t-0 sm:pt-0">
        <span className="text-xs text-muted-foreground">Subtotal</span>

        <span className="text-base font-bold tracking-tight tabular-nums sm:text-lg">
          {formatCurrency(subtotal)}
        </span>
      </div>
    </article>
  );
}
