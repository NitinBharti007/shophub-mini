import type { NextRequest } from "next/server";
import { getProducts } from "@/features/products/server";

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "20");

  if (!Number.isInteger(page) || page < 1) {
    return Response.json({ message: "Invalid page number" }, { status: 400 });
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return Response.json({ message: "Invalid limit" }, { status: 400 });
  }

  const result = getProducts({
    search,
    category,
    page,
    limit,
  });

  return Response.json(result);
}
