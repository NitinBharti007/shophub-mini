import { z } from "zod";

import { checkoutItemSchema } from "../model/checkout.schema";

import type { CheckoutRequest, CheckoutQuote } from "../model/checkout.types";

const checkoutResponseSchema = z.discriminatedUnion("success", [
  z.object({
    success: z.literal(true),

    data: z.object({
      items: z.array(
        checkoutItemSchema.extend({
          name: z.string(),
          unitPrice: z.number().int().nonnegative(),
          lineTotal: z.number().int().nonnegative(),
        }),
      ),

      subtotal: z.number().int().nonnegative(),
      shippingFee: z.number().int().nonnegative(),
      total: z.number().int().nonnegative(),
    }),
  }),

  z.object({
    success: z.literal(false),
    code: z.string(),
    message: z.string(),
  }),
]);

export async function submitCheckout(
  payload: CheckoutRequest,
): Promise<CheckoutQuote> {
  const response = await fetch("/api/checkout", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(payload),
  });

  const body: unknown = await response.json().catch(() => null);

  const result = checkoutResponseSchema.safeParse(body);

  if (!result.success) {
    throw new Error("Invalid response from checkout server");
  }

  if (!result.data.success) {
    throw new Error(result.data.message);
  }

  if (!response.ok) {
    throw new Error("Checkout validation failed");
  }

  return result.data.data;
}
