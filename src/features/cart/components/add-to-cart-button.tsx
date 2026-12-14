"use client";

import { ShoppingCart } from "lucide-react";

import { useCartHydrated } from "../hooks/use-cart-hydrated";
import { useCartStore } from "../model/cart.store";

import type { AddCartItem } from "../model/cart.types";
import { Button } from "@/shared/components/ui/button";

interface AddToCartButtonProps {
  product: AddCartItem;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const isHydrated = useCartHydrated();

  const addItem = useCartStore((state) => state.addItem);

  const quantity = useCartStore(
    (state) =>
      state.items.find((item) => item.productId === product.productId)
        ?.quantity ?? 0,
  );

  const isOutOfStock = product.stock <= 0;

  const isStockLimitReached = quantity >= product.stock;

  const isDisabled = !isHydrated || isOutOfStock || isStockLimitReached;

  const label = !isHydrated
    ? "Loading cart..."
    : isOutOfStock
      ? "Out of stock"
      : isStockLimitReached
        ? "Stock limit reached"
        : quantity > 0
          ? "Add another"
          : "Add to cart";

  return (
    <Button
      variant="primary"
      size="md"
      disabled={isDisabled}
      aria-label={`${label}: ${product.name}`}
      onClick={() => addItem(product)}
      className="w-full"
    >
      <ShoppingCart size={17} strokeWidth={1.8} aria-hidden="true" />

      {label}

      {isHydrated && quantity > 0 && !isDisabled && (
        <span className="rounded-md bg-primary-foreground/20 px-1.5 py-0.5 text-xs">
          {quantity}
        </span>
      )}
    </Button>
  );
}
