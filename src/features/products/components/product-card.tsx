import Image from "next/image";

import { AddToCartButton } from "@/features/cart";
import { formatCurrency } from "@/shared/utils/format-currency";

import type { Product } from "../model/product.types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isInStock = product.stock > 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md">
      {/* Product image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={600}
          height={600}
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-contain transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      {/* Product content */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Category and stock */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium capitalize text-muted-foreground">
            {product.category}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
              isInStock
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                isInStock ? "bg-green-600" : "bg-red-500"
              }`}
            />

            {isInStock ? "In stock" : "Out of stock"}
          </span>
        </div>

        {/* Product name and description */}
        <div className="space-y-1">
          <h2 className="line-clamp-2 text-base font-semibold leading-snug">
            {product.name}
          </h2>

          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        </div>

        {/* Pricing and cart action */}
        <div className="mt-auto space-y-3 pt-2">
          <p className="text-xl font-bold tracking-tight tabular-nums">
            {formatCurrency(product.price)}
          </p>

          <AddToCartButton
            product={{
              productId: product.id,
              name: product.name,
              price: product.price,
              imageUrl: product.imageUrl,
              stock: product.stock,
            }}
          />
        </div>
      </div>
    </article>
  );
}
