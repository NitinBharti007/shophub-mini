import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductCatalog } from "@/features/products";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <Suspense fallback={<p>Loading products...</p>}>
        <ProductCatalog />
      </Suspense>
    </main>
  );
}
