"use client";

import { useSyncExternalStore } from "react";
import {
  getOrderHistorySnapshot,
  parseOrderHistory,
  subscribeToOrderHistory,
} from "../model/order-history";

function getServerSnapshot(): null {
  return null;
}

export function useOrderHistory() {
  const snapshot = useSyncExternalStore<string | null>(
    subscribeToOrderHistory,
    getOrderHistorySnapshot,
    getServerSnapshot,
  );
  return {
    isHydrated: snapshot !== null,
    orders: snapshot === null ? [] : parseOrderHistory(snapshot),
  };
}
