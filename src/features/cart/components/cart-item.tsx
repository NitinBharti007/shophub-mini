"use client";

import Image from "next/image";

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

  return (
    <article className="flex flex-col gap-4 rounded-lg border bg-card p-4 sm:flex-row">
      {/* Product image */}
      <Image
        src={item.imageUrl}
        alt={item.name}
        width={112}
        height={112}
        className="aspect-square shrink-0 rounded-md object-contain"
      />

      {/* Product details */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="space-y-1">
          <h2 className="font-semibold">{item.name}</h2>

          <p className="text-sm text-muted-foreground">
            {formatCurrency(item.price)} per unit
          </p>

          <p className="text-xs text-muted-foreground">
            Available stock: {item.stock}
          </p>
        </div>

        {/* Quantity controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-md border">
            <button
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
              disabled={isMinimumQuantity}
              onClick={() => decreaseQuantity(item.productId)}
              className="px-3 py-2 hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              −
            </button>

            <span
              aria-live="polite"
              className="min-w-10 border-x px-3 py-2 text-center text-sm"
            >
              {item.quantity}
            </span>

            <button
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
              disabled={isStockLimitReached}
              onClick={() => increaseQuantity(item.productId)}
              className="px-3 py-2 hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
          </div>

          <button
            type="button"
            aria-label={`Remove ${item.name} from cart`}
            onClick={() => removeItem(item.productId)}
            className="text-sm font-medium text-destructive hover:underline"
          >
            Remove
          </button>
        </div>

        {isStockLimitReached && (
          <p role="status" className="text-xs text-warning">
            Stock limit reached
          </p>
        )}
      </div>

      {/* Item subtotal */}
      <div className="space-y-1 sm:text-right">
        <p className="text-xs text-muted-foreground">Subtotal</p>

        <p className="text-lg font-semibold">{formatCurrency(subtotal)}</p>
      </div>
    </article>
  );
}
