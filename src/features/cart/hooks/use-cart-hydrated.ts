"use client";

import { useSyncExternalStore } from "react";

import { useCartStore } from "../model/cart.store";

function subscribe(callback: () => void) {
  const unsubscribeStart = useCartStore.persist?.onHydrate(callback);

  const unsubscribeFinish = useCartStore.persist?.onFinishHydration(callback);

  return () => {
    unsubscribeStart?.();
    unsubscribeFinish?.();
  };
}

function getSnapshot() {
  return useCartStore.persist?.hasHydrated() ?? true;
}

function getServerSnapshot() {
  return false;
}

export function useCartHydrated() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
