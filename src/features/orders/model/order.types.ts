import type { z } from "zod";

import type { orderItemSchema, orderReceiptSchema } from "./order.schema";

export type OrderItem = z.infer<typeof orderItemSchema>;
export type OrderReceipt = z.infer<typeof orderReceiptSchema>;

export type OrderStatus = OrderReceipt["status"];
export type OrderPaymentMethod = OrderReceipt["paymentMethod"];
export type PaymentStatus = OrderReceipt["paymentStatus"];

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone: string;
}

export interface OrderShippingAddress {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface Order extends OrderReceipt {
  customer: OrderCustomer;
  shippingAddress: OrderShippingAddress;
}

export type CreateOrderInput = Omit<
  Order,
  "id" | "status" | "paymentStatus" | "createdAt"
>;
