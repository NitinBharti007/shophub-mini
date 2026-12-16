import { getProductsByIds } from "@/features/products/server";

import { checkoutSchema } from "../model/checkout.schema";

import type {
  ValidatedCheckout,
  ValidatedCheckoutItem,
} from "../model/checkout.types";

type CheckoutErrorCode =
  | "INVALID_REQUEST"
  | "PRODUCT_NOT_FOUND"
  | "INSUFFICIENT_STOCK";

type CheckoutResult =
  | {
      success: true;
      data: ValidatedCheckout;
    }
  | {
      success: false;
      code: CheckoutErrorCode;
      message: string;
    };

export function validateCheckout(input: unknown): CheckoutResult {
  // 1. Validate request structure

  const result = checkoutSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      code: "INVALID_REQUEST",
      message: result.error.issues[0]?.message ?? "Invalid checkout request",
    };
  }

  const request = result.data;

  // 2. Retrieve requested products

  const productIds = request.items.map((item) => item.productId);

  const products = getProductsByIds(productIds);

  // 3. Create product lookup map

  const productMap = new Map(products.map((product) => [product.id, product]));

  const validatedItems: ValidatedCheckoutItem[] = [];

  // 4. Validate each cart item

  for (const item of request.items) {
    const product = productMap.get(item.productId);

    if (!product) {
      return {
        success: false,
        code: "PRODUCT_NOT_FOUND",
        message: "A product in your cart no longer exists",
      };
    }

    if (item.quantity > product.stock) {
      return {
        success: false,
        code: "INSUFFICIENT_STOCK",
        message: `Insufficient stock for ${product.name}`,
      };
    }

    validatedItems.push({
      productId: product.id,
      name: product.name,
      quantity: item.quantity,
      unitPrice: product.price,
      lineTotal: product.price * item.quantity,
    });
  }

  // 5. Calculate actual subtotal

  const subtotal = validatedItems.reduce(
    (total, item) => total + item.lineTotal,
    0,
  );

  const shippingFee = 0;

  const total = subtotal + shippingFee;

  // 6. Return validated checkout

  return {
    success: true,
    data: {
      request,
      items: validatedItems,
      subtotal,
      shippingFee,
      total,
    },
  };
}
