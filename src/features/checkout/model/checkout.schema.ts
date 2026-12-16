import { z } from "zod";

export const customerDetailsSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),

  email: z.email("Enter a valid email address"),

  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid mobile number"),
});

export const shippingAddressSchema = z.object({
  addressLine1: z.string().trim().min(5, "Enter a valid address").max(200),

  addressLine2: z.string().trim().max(200).optional(),

  city: z.string().trim().min(2, "City is required").max(100),

  state: z.string().trim().min(2, "State is required").max(100),

  postalCode: z.string().regex(/^[1-9]\d{5}$/, "Enter a valid PIN code"),
});

export const checkoutItemSchema = z.object({
  productId: z.string().trim().min(1, "Product ID is required"),

  quantity: z.number().int().min(1, "Quantity must be at least 1").max(100),
});

export const paymentMethodSchema = z.enum(["cod", "simulated"]);

export const checkoutSchema = z.object({
  customer: customerDetailsSchema,

  shippingAddress: shippingAddressSchema,

  items: z
    .array(checkoutItemSchema)
    .min(1, "Cart cannot be empty")
    .max(100)
    .refine(
      (items) =>
        new Set(items.map((item) => item.productId)).size === items.length,
      "Duplicate products are not allowed",
    ),

  paymentMethod: paymentMethodSchema,
});

export const checkoutFormSchema = checkoutSchema.omit({
  items: true,
});
