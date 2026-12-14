import type {
  ProductQueryParams,
  ProductResponse,
} from "../model/product.types";

export async function fetchProducts(
  params: ProductQueryParams,
  signal?: AbortSignal,
): Promise<ProductResponse> {
  const { search, category, page, limit } = params;

  const searchParams = new URLSearchParams();

  searchParams.set("page", String(page));
  searchParams.set("limit", String(limit));

  if (search) {
    searchParams.set("search", search);
  }

  if (category) {
    searchParams.set("category", category);
  }

  const response = await fetch(`/api/products?${searchParams.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}
