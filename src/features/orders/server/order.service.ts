import { randomUUID } from "node:crypto";

import type { CreateOrderInput, Order, OrderReceipt } from "../model/order.types";
import { orderReceiptSchema } from "../model/order.schema";
import { saveOrderAttempt } from "./order-repository";

export function createOrder(
  input: CreateOrderInput,
  key: string,
  fingerprint: string,
): Order {
  const order: Order = {
    ...input,
    id: randomUUID(),
    status: "confirmed",
    paymentStatus: input.paymentMethod === "cod" ? "pending" : "simulated_paid",
    createdAt: new Date().toISOString(),
  };

  return saveOrderAttempt(key, fingerprint, order);
}

export function toOrderReceipt(order: Order): OrderReceipt {
  // Schema strips extra fields, including contact and shipping details.
  return orderReceiptSchema.parse(order);
}
