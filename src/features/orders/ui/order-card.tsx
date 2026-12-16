import { formatCurrency } from "@/shared/utils/format-currency";

import type { OrderReceipt, OrderStatus } from "../model/order.types";

interface OrderCardProps {
  order: OrderReceipt;
}

const statusClasses: Record<OrderStatus, string> = {
  confirmed: "bg-green-50 text-green-800",
  shipped: "bg-blue-50 text-blue-800",
  delivered: "bg-green-50 text-green-800",
  cancelled: "bg-red-50 text-red-800",
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export function OrderCard({ order }: OrderCardProps) {
  return (
    <article className="min-w-0 space-y-4 rounded-xl border bg-card p-4 sm:p-5">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b pb-3">
        <div className="min-w-0 space-y-1">
          <h2 className="font-semibold" title={order.id}>
            Order #{order.id.slice(0, 8).toUpperCase()}
          </h2>

          <time
            dateTime={order.createdAt}
            className="block text-xs text-muted-foreground sm:text-sm"
          >
            {dateFormatter.format(new Date(order.createdAt))}
          </time>
        </div>

        <span
          className={`rounded-md px-2 py-1 text-xs font-medium capitalize ${statusClasses[order.status]}`}
        >
          {order.status}
        </span>
      </header>

      <ul className="divide-y">
        {order.items.map((item) => (
          <li
            key={item.productId}
            className="flex min-w-0 flex-wrap items-start justify-between gap-2 py-3 first:pt-0 last:pb-0"
          >
            <div className="min-w-0 flex-1 space-y-1">
              <p className="break-words text-sm font-semibold sm:text-base">
                {item.name}
              </p>

              <p className="text-sm text-muted-foreground">
                {item.quantity} × {formatCurrency(item.unitPrice)}
              </p>
            </div>

            <p className="shrink-0 text-sm font-semibold tabular-nums">
              {formatCurrency(item.lineTotal)}
            </p>
          </li>
        ))}
      </ul>

      <footer className="flex flex-wrap items-end justify-between gap-4 border-t pt-3 text-sm">
        <div className="space-y-1">
          <p className="font-medium">
            {order.paymentMethod === "cod"
              ? "Cash on delivery"
              : "Simulated online payment"}
          </p>

          <p className="text-xs text-muted-foreground">
            {order.paymentStatus === "pending"
              ? "Payment pending (demo)"
              : "Simulated payment successful"}
          </p>
        </div>

        <dl className="w-full space-y-1 sm:w-auto sm:min-w-48">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-medium tabular-nums">
              {formatCurrency(order.subtotal)}
            </dd>
          </div>

          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Shipping</dt>
            <dd className="font-medium tabular-nums">
              {order.shippingFee === 0
                ? "Free"
                : formatCurrency(order.shippingFee)}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 border-t pt-2">
            <dt className="font-medium">Order total</dt>
            <dd className="text-base font-bold tabular-nums sm:text-lg">
              {formatCurrency(order.total)}
            </dd>
          </div>
        </dl>
      </footer>
    </article>
  );
}
