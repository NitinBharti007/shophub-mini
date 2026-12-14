"use client";

import { useCartHydrated } from "../hooks/use-cart-hydrated";
import { useCartStore } from "../model/cart.store";

import type { AddCartItem } from "../model/cart.types";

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

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={() => addItem(product)}
      className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {!isHydrated
        ? "Loading cart..."
        : isOutOfStock
          ? "Out of stock"
          : isStockLimitReached
            ? "Stock limit reached"
            : "Add to cart"}
    </button>
  );
}
