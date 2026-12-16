import type {
  Product,
  ProductQueryParams,
  ProductResponse,
} from "../model/product.types";
import { mockProducts } from "./mock-products";

// One mutable demo catalog per Node process, shared across route modules.
const globals = globalThis as typeof globalThis & { __shopHubCatalog?: Product[] };
const catalog = (globals.__shopHubCatalog ??= structuredClone(mockProducts));

export function getProducts(params: ProductQueryParams): ProductResponse {
  const { search = "", category = "", limit, page } = params;

  let filterProducts = catalog;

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

  return catalog.filter((product) => ids.has(product.id));
}

export function deductProductStock(items: { productId: string; quantity: number }[]): boolean {
  const requested = new Map<string, number>();
  for (const item of items) {
    if (!Number.isSafeInteger(item.quantity) || item.quantity < 1) return false;
    requested.set(item.productId, (requested.get(item.productId) ?? 0) + item.quantity);
  }

  const changes: { product: Product; quantity: number }[] = [];
  for (const [id, quantity] of requested) {
    const product = catalog.find((entry) => entry.id === id);
    if (!product || product.stock < quantity) return false;
    changes.push({ product, quantity });
  }
  // Validate the whole batch before mutating any stock.
  for (const { product, quantity } of changes) product.stock -= quantity;
  return true;
}

export function restoreProductStock(items: { productId: string; quantity: number }[]) {
  for (const item of items) {
    const product = catalog.find((entry) => entry.id === item.productId);
    if (product) product.stock += item.quantity;
  }
}
