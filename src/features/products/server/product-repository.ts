import type {
  Product,
  ProductQueryParams,
  ProductResponse,
} from "../model/product.types";
import { mockProducts } from "./mock-products";

export function getProducts(params: ProductQueryParams): ProductResponse {
  const { search = "", category = "", limit, page } = params;

  let filterProducts = mockProducts;

  if (search) {
    filterProducts = filterProducts.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  if (category) {
    filterProducts = filterProducts.filter(
      (product) => product.category === category,
    );
  }

  const total = filterProducts.length;

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const products = filterProducts.slice(startIndex, endIndex);

  const totalPages = Math.ceil(total / limit);

  return {
    products,
    limit,
    page,
    total,
    totalPages,
  };
}

export function getProductsByIds(productIds: string[]): Product[] {
  const ids = new Set(productIds);

  return mockProducts.filter((product) => ids.has(product.id));
}
