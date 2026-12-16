import type { Order } from "../model/order.types";

interface OrderAttempt {
  fingerprint: string;
  order: Order;
}

// Demo storage shared by route modules inside a single Node process.
// Not durable, transactional, or shared across server instances.
const globals = globalThis as typeof globalThis & {
  __shopHubOrderAttempts?: Map<string, OrderAttempt>;
};

const attempts = (globals.__shopHubOrderAttempts ??= new Map());

export function getOrderAttempt(key: string): OrderAttempt | undefined {
  const attempt = attempts.get(key);
  return attempt ? structuredClone(attempt) : undefined;
}

export function saveOrderAttempt(
  key: string,
  fingerprint: string,
  order: Order,
): Order {
  if (attempts.has(key)) {
    throw new Error("Order attempt already exists");
  }

  attempts.set(key, { fingerprint, order: structuredClone(order) });
  return structuredClone(order);
}
