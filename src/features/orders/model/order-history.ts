"use client";

import { z } from "zod";

import { orderReceiptSchema } from "./order.schema";
import type { OrderReceipt } from "./order.types";

const STORAGE_KEY = "shophub-order-receipts-v1";
const EVENT = "shophub-order-receipts";
const historySchema = z.array(orderReceiptSchema);
let fallback: string | null = null;

export function parseOrderHistory(raw: string): OrderReceipt[] {
  try {
    const result = historySchema.safeParse(JSON.parse(raw));
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

export function getOrderHistorySnapshot(): string {
  if (fallback !== null) return fallback;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

export function subscribeToOrderHistory(notify: () => void) {
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", notify);
  };
}

export function rememberOrder(receipt: OrderReceipt): boolean {
  const safeReceipt = orderReceiptSchema.parse(receipt);
  const history = parseOrderHistory(getOrderHistorySnapshot());
  const next = JSON.stringify([
    safeReceipt,
    ...history.filter((item) => item.id !== safeReceipt.id),
  ].slice(0, 100));

  let saved = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
    fallback = null;
  } catch {
    fallback = next;
    saved = false;
  }
  window.dispatchEvent(new Event(EVENT));
  return saved;
}
