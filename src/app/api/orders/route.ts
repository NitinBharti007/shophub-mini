import { placeOrder } from "@/features/checkout/server";

export async function POST(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, code: "INVALID_JSON", message: "Invalid request body" }, { status: 400, headers });
  }

  try {
    const result = placeOrder(body, request.headers.get("Idempotency-Key"));
    if (!result.success) {
      return Response.json({ success: false, code: result.code, message: result.message }, { status: result.status, headers });
    }

    return Response.json({ success: true, data: result.data }, { status: result.replayed ? 200 : 201, headers });
  } catch {
    console.error("Unexpected demo order error");
    return Response.json({ success: false, code: "INTERNAL_SERVER_ERROR", message: "Unable to confirm order. Retry the same submission." }, { status: 500, headers });
  }
}
