"use client";

import { useCartStore } from "../model/cart.store";

interface PurchasedItem {
  productId: string;
  quantity: number;
}

export function useRemovePurchasedItems() {
  return (purchased: PurchasedItem[]) => {
    const quantities = new Map(purchased.map((item) => [item.productId, item.quantity]));
    useCartStore.setState((state) => ({
      items: state.items
        .map((item) => ({
          ...item,
          quantity: Math.max(0, item.quantity - (quantities.get(item.productId) ?? 0)),
        }))
        .filter((item) => item.quantity > 0),
    }));
  };
}
