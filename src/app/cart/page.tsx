import type { Metadata } from "next";

import { CartView } from "@/features/cart";

export const metadata: Metadata = {
  title: "Shopping Cart",
};

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Shopping Cart
      </h1>

      <CartView />
    </main>
  );
}
