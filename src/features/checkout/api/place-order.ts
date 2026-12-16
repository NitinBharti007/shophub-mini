import { orderResponseSchema, type OrderReceipt } from "@/features/orders";
import type { PlaceOrderRequest } from "../model/checkout.types";

export async function placeOrderRequest(
  payload: PlaceOrderRequest,
  key: string,
): Promise<OrderReceipt> {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify(payload),
  });

  const parsed = orderResponseSchema.safeParse(await response.json().catch(() => null));
  if (!parsed.success) throw new Error("Invalid order response. Retry the same submission.");
  if (!parsed.data.success) throw new Error(parsed.data.message);
  if (!response.ok) throw new Error("Unable to confirm order");
  return parsed.data.data;
}
