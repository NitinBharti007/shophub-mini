import { useQuery } from "@tanstack/react-query";

import { fetchProducts } from "../api/fetch-products";

import type { ProductQueryParams } from "../model/product.types";

export function useProducts(params: ProductQueryParams) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: ({ signal }) => fetchProducts(params, signal),
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}
