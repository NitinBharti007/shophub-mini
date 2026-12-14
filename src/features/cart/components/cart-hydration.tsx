"use client";

import { useEffect } from "react";

import { useCartStore } from "../model/cart.store";

export function CartHydration() {
  useEffect(() => {
    void useCartStore.persist?.rehydrate();
  }, []);

  return null;
}
