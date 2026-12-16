import type { Metadata } from "next";
import { OrderHistory } from "@/features/orders";

export const metadata: Metadata = { title: "My Orders" };

export default function OrdersPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">My Orders</h1>
      <OrderHistory />
    </main>
  );
}
