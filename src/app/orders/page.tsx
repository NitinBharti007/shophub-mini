import type { Metadata } from "next";

import { OrderHistory } from "@/features/orders";

export const metadata: Metadata = {
  title: "My Orders",
};

export default function OrdersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <OrderHistory />
    </main>
  );
}
