import Image from "next/image";
import type { Product } from "../model/product.types";
import { formatCurrency } from "@/shared/utils/format-currency";
import { AddToCartButton } from "@/features/cart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isInStock = product.stock > 0;

  return (
    <article className="flex flex-col gap-3 rounded-lg border p-4">
      <div className="space-y-1">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={600}
          height={600}
          className="aspect-square w-full rounded-md object-contain"
        />
        <h2 className="text-lg font-semibold">{product.name}</h2>

        <p className="text-sm text-muted-foreground">{product.description}</p>
      </div>

      <p className="text-xs capitalize text-muted-foreground">
        {product.category}
      </p>

      <div className="mt-auto flex items-center justify-between gap-2">
        <p className="text-lg font-semibold">{formatCurrency(product.price)}</p>

        <span
          className={`rounded-full px-2 py-1 text-xs font-medium ${
            isInStock
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {isInStock ? "In stock" : "Out of stock"}
        </span>
      </div>
      <AddToCartButton
        product={{
          productId: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          stock: product.stock,
        }}
      />
    </article>
  );
}
