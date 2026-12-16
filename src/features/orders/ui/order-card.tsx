import { Package, ReceiptText } from "lucide-react";

import { formatCurrency } from "@/shared/utils/format-currency";

import type { OrderReceipt, OrderStatus } from "../model/order.types";

const statusStyles: Record<OrderStatus, string> = {
  confirmed: "bg-green-50 text-green-800 ring-green-200",
  shipped: "bg-blue-50 text-blue-800 ring-blue-200",
  delivered: "bg-green-50 text-green-800 ring-green-200",
  cancelled: "bg-red-50 text-red-800 ring-red-200",
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

interface OrderCardProps {
  order: OrderReceipt;
}

export function OrderCard({ order }: OrderCardProps) {
  const quantity = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const shortId = order.id.slice(0, 8).toUpperCase();
  const isCod = order.paymentMethod === "cod";

  return (
    <article className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b bg-muted/40 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border bg-card text-primary">
            <ReceiptText size={21} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold tracking-tight sm:text-lg" title={order.id}>
              Order #{shortId}
            </h2>
            <time dateTime={order.createdAt} className="block text-xs text-muted-foreground sm:text-sm">
              {dateFormatter.format(new Date(order.createdAt))}
            </time>
          </div>
        </div>
        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold capitalize ring-1 ring-inset ${statusStyles[order.status]}`}>
          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
          {order.status}
        </span>
      </header>

      <div className="grid min-w-0 sm:grid-cols-[minmax(0,1fr)_minmax(180px,240px)]">
        <section aria-label="Ordered products" className="min-w-0 px-4 py-4 sm:px-6 sm:py-5">
          <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
            <span>Products</span>
            <span>{quantity} {quantity === 1 ? "item" : "items"}</span>
          </div>
          <ul className="divide-y">
            {order.items.map((item) => (
              <li key={item.productId} className="flex min-w-0 items-start gap-3 py-3 sm:items-center">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Package size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm font-semibold leading-snug">{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Qty {item.quantity} × {formatCurrency(item.unitPrice)}
                  </p>
                  <p className="mt-1 text-sm font-semibold tabular-nums sm:hidden">
                    {formatCurrency(item.lineTotal)}
                  </p>
                </div>
                <p className="hidden shrink-0 text-sm font-semibold tabular-nums sm:block">
                  {formatCurrency(item.lineTotal)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Order total" className="min-w-0 border-t bg-muted/20 px-4 py-4 sm:border-t-0 sm:border-l sm:px-5 sm:py-5">
          <h3 className="mb-4 text-sm font-semibold">Order summary</h3>
          <dl className="space-y-2.5 text-sm">
            <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="ml-auto font-medium tabular-nums">{formatCurrency(order.subtotal)}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="ml-auto font-medium tabular-nums">
                {order.shippingFee === 0 ? "Free" : formatCurrency(order.shippingFee)}
              </dd>
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 border-t pt-3">
              <dt className="font-semibold">Total</dt>
              <dd className="ml-auto text-lg font-bold tracking-tight text-primary tabular-nums">
                {formatCurrency(order.total)}
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs sm:px-6 sm:text-sm">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium">{isCod ? "Cash on delivery" : "Simulated online payment"}</span>
          <span className="text-muted-foreground">· Demo payment</span>
        </div>
        <span className={`rounded-md px-2 py-1 text-xs font-medium ${order.paymentStatus === "pending" ? "bg-amber-50 text-amber-800" : "bg-green-50 text-green-800"}`}>
          {order.paymentStatus === "pending" ? "Payment pending" : "Simulated paid"}
        </span>
      </footer>
    </article>
  );
}
