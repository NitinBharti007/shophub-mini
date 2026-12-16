import { createHash } from "node:crypto";
import { z } from "zod";

import { createOrder, getOrderAttempt, toOrderReceipt } from "@/features/orders/server";
import type { OrderReceipt } from "@/features/orders/server";
import { deductProductStock, restoreProductStock } from "@/features/products/server";

import { checkoutSchema } from "../model/checkout.schema";
import { validateCheckout } from "./checkout.service";

const placeOrderSchema = checkoutSchema.extend({
  expectedTotal: z.number().int().nonnegative(),
});

type Failure = { success: false; code: string; message: string; status: number };
type Result = Failure | { success: true; data: OrderReceipt; replayed: boolean };

function fail(code: string, message: string, status = 409): Failure {
  return { success: false, code, message, status };
}

// Intentionally synchronous for the single-process demo.
// A real implementation must use a database transaction and durable idempotency.
export function placeOrder(input: unknown, key: string | null): Result {
  if (!z.uuid().safeParse(key).success || key === null) {
    return fail("INVALID_KEY", "A valid idempotency key is required", 400);
  }

  const parsed = placeOrderSchema.safeParse(input);
  if (!parsed.success) {
    return fail("INVALID_REQUEST", parsed.error.issues[0]?.message ?? "Invalid order", 400);
  }
  const { expectedTotal, ...request } = parsed.data;
  const fingerprint = createHash("sha256").update(JSON.stringify(parsed.data)).digest("hex");

  const attempt = getOrderAttempt(key);
  if (attempt) {
    if (attempt.fingerprint !== fingerprint) {
      return fail("IDEMPOTENCY_CONFLICT", "This checkout attempt has different order details");
    }
    return { success: true, data: toOrderReceipt(attempt.order), replayed: true };
  }

  const result = validateCheckout(request);
  if (!result.success) {
    return fail(result.code, result.message, result.code === "INVALID_REQUEST" ? 400 : 409);
  }

  const { items, subtotal, shippingFee, total } = result.data;
  if (total !== expectedTotal) {
    return fail("PRICE_CHANGED", "Prices have changed. Refresh products and update your cart before placing the order.");
  }

  if (!deductProductStock(items)) {
    return fail("INSUFFICIENT_STOCK", "Stock changed. Please update your cart.");
  }

  let order: ReturnType<typeof createOrder>;
  try {
    order = createOrder({
      customer: request.customer,
      shippingAddress: request.shippingAddress,
      items,
      subtotal,
      shippingFee,
      total,
      paymentMethod: request.paymentMethod,
    }, key, fingerprint);
  } catch (error) {
    restoreProductStock(items);
    throw error;
  }

  return { success: true, data: toOrderReceipt(order), replayed: false };
}
