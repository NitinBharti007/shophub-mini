import type { z } from "zod";

import type {
  customerDetailsSchema,
  shippingAddressSchema,
  checkoutItemSchema,
  paymentMethodSchema,
  checkoutSchema,
  checkoutFormSchema,
} from "./checkout.schema";

export type CustomerDetails = z.infer<typeof customerDetailsSchema>;

export type ShippingAddress = z.infer<typeof shippingAddressSchema>;

export type CheckoutItem = z.infer<typeof checkoutItemSchema>;

export type PaymentMethod = z.infer<typeof paymentMethodSchema>;

export type CheckoutRequest = z.infer<typeof checkoutSchema>;

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

export interface ValidatedCheckoutItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface ValidatedCheckout {
  request: CheckoutRequest;
  items: ValidatedCheckoutItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

export type CheckoutQuote = Omit<ValidatedCheckout, "request">;

export type PlaceOrderRequest = CheckoutRequest & {
  expectedTotal: number;
};
