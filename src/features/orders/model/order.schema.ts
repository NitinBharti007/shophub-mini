import { z } from "zod";

export const orderItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().int().nonnegative(),
  lineTotal: z.number().int().nonnegative(),
});

export const orderReceiptSchema = z.object({
  id: z.uuid(),
  items: z.array(orderItemSchema).min(1),
  subtotal: z.number().int().nonnegative(),
  shippingFee: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
  paymentMethod: z.enum(["cod", "simulated"]),
  paymentStatus: z.enum(["pending", "simulated_paid"]),
  status: z.enum(["confirmed", "shipped", "delivered", "cancelled"]),
  createdAt: z.iso.datetime(),
});

export const orderResponseSchema = z.discriminatedUnion("success", [
  z.object({
    success: z.literal(true),
    data: orderReceiptSchema,
  }),
  z.object({
    success: z.literal(false),
    code: z.string(),
    message: z.string(),
  }),
]);
