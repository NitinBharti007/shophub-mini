"use client";

import Link from "next/link";
import { ReceiptText, ShoppingBag } from "lucide-react";

import { formatCurrency } from "@/shared/utils/format-currency";
import { useOrderHistory } from "../hooks/use-order-history";

export function OrderHistory() {
  const { isHydrated, orders } = useOrderHistory();

  if (!isHydrated) {
    return <p role="status" className="rounded-xl border bg-card p-6">Loading orders…</p>;
  }

  if (orders.length === 0) {
    return (
      <section className="flex flex-col items-center gap-4 rounded-xl border bg-card p-12 text-center">
        <ShoppingBag size={40} className="text-muted-foreground" aria-hidden="true" />
        <h2 className="text-xl font-semibold">No orders yet</h2>
        <p className="text-sm text-muted-foreground">Demo orders placed on this browser will appear here.</p>
        <Link href="/products" className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">Browse products</Link>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">
        Demo receipts for this browser (up to 100). If browser storage is unavailable, receipts may only last until refresh. This is not live shipment or payment tracking.
      </p>
      {orders.map((order) => (
        <article key={order.id} className="overflow-hidden rounded-xl border bg-card">
          <header className="flex flex-wrap items-start justify-between gap-3 border-b bg-muted/30 p-4 sm:p-5">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 font-semibold">
                <ReceiptText size={18} aria-hidden="true" />
                Order #{order.id.slice(0, 8).toUpperCase()}
              </div>
              <p className="text-xs text-muted-foreground">
                {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(order.createdAt))}
              </p>
            </div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium capitalize text-green-800">{order.status}</span>
          </header>
          <div className="space-y-3 p-4 sm:p-5">
            {order.items.map((item) => (
              <div key={item.productId} className="flex items-start justify-between gap-3 border-b pb-3 text-sm">
                <div className="min-w-0">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-muted-foreground">{item.quantity} × {formatCurrency(item.unitPrice)}</p>
                </div>
                <p className="shrink-0 font-semibold">{formatCurrency(item.lineTotal)}</p>
              </div>
            ))}
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1 text-sm">
                <p>{order.paymentMethod === "cod" ? "Cash on delivery" : "Simulated online payment"}</p>
                <p className="text-xs text-muted-foreground">{order.paymentStatus === "pending" ? "Payment pending (demo)" : "Simulated payment successful — no money charged"}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Order total</p>
                <p className="text-xl font-bold">{formatCurrency(order.total)}</p>
              </div>
            </div>
          </div>
        </article>
      ))}
      <Link href="/products" className="inline-flex rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">Continue shopping</Link>
    </div>
  );
}
