import { validateCheckout } from "@/features/checkout/server";

import type { CheckoutQuote } from "@/features/checkout/model/checkout.types";

export async function POST(request: Request) {
  let body: unknown;

  // 1. Parse incoming JSON

  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        success: false,
        code: "INVALID_JSON",
        message: "Invalid JSON request body",
      },
      { status: 400 },
    );
  }

  // 2. Execute checkout service

  try {
    const result = validateCheckout(body);

    if (!result.success) {
      const status = result.code === "INVALID_REQUEST" ? 400 : 409;

      return Response.json(
        {
          success: false,
          code: result.code,
          message: result.message,
        },
        { status },
      );
    }

    // 3. Prepare public response

    const quote: CheckoutQuote = {
      items: result.data.items,
      subtotal: result.data.subtotal,
      shippingFee: result.data.shippingFee,
      total: result.data.total,
    };

    // 4. Return successful response

    return Response.json(
      {
        success: true,
        data: quote,
      },
      { status: 200 },
    );
  } catch {
    console.error("Unexpected checkout validation error");

    return Response.json(
      {
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message: "Unable to validate checkout",
      },
      { status: 500 },
    );
  }
}
