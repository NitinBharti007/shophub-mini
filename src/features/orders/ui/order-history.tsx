"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ReceiptText, Search, ShoppingBag } from "lucide-react";

import { formatCurrency } from "@/shared/utils/format-currency";

import { useOrderHistory } from "../hooks/use-order-history";
import type { OrderPaymentMethod } from "../model/order.types";
import { OrderCard } from "./order-card";

type PaymentFilter = "all" | OrderPaymentMethod;

const browseClasses = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90";

function OrderHistorySkeleton() {
  return (
    <div role="status" aria-label="Loading your orders" className="space-y-5">
      <div aria-hidden="true" className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="space-y-3 rounded-xl border bg-card p-5 motion-safe:animate-pulse">
            <div className="h-3 w-24 rounded bg-muted" />
            <div className="h-7 w-28 rounded bg-muted" />
          </div>
        ))}
      </div>
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} aria-hidden="true" className="space-y-4 rounded-xl border bg-card p-5 motion-safe:animate-pulse">
          <div className="h-5 w-40 rounded bg-muted" />
          <div className="flex items-center gap-3 border-t pt-4">
            <div className="size-12 shrink-0 rounded-lg bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="h-3 w-1/2 rounded bg-muted" />
            </div>
          </div>
          <div className="h-10 rounded-lg bg-muted" />
        </div>
      ))}
    </div>
  );
}

export function OrderHistory() {
  const { isHydrated, orders } = useOrderHistory();
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>("all");

  const searchTerm = search.trim().toLowerCase().replace(/^#/, "");
  const visibleOrders = orders.filter((order) => {
    const matchesPayment = paymentFilter === "all" || order.paymentMethod === paymentFilter;
    const matchesSearch =
      !searchTerm ||
      order.id.toLowerCase().includes(searchTerm) ||
      order.items.some((item) => item.name.toLowerCase().includes(searchTerm));
    return matchesPayment && matchesSearch;
  });

  const itemCount = orders.reduce(
    (sum, order) => sum + order.items.reduce((count, item) => count + item.quantity, 0),
    0,
  );
  const orderValue = orders.reduce((sum, order) => sum + order.total, 0);

  function clearFilters() {
    setSearch("");
    setPaymentFilter("all");
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
            <ReceiptText size={25} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">My orders</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Find past purchases and view your order receipts.
          </p>
        </div>
        {isHydrated && orders.length > 0 && (
          <Link href="/products" className={browseClasses}>
            Continue shopping
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </header>

      {!isHydrated ? (
        <OrderHistorySkeleton />
      ) : orders.length === 0 ? (
        <section className="flex flex-col items-center gap-5 rounded-xl border bg-card px-5 py-16 text-center shadow-sm sm:py-24">
          <div className="flex size-20 items-center justify-center rounded-full bg-accent text-primary">
            <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight">Your order history is empty</h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Once you place a demo order, you can find its receipt and payment details here.
            </p>
          </div>
          <Link href="/products" className={browseClasses}>
            Browse products
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      ) : (
        <>
          <dl className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
              <dt className="text-sm font-medium text-muted-foreground">Total orders</dt>
              <dd className="mt-2 text-2xl font-bold tracking-tight tabular-nums">{orders.length}</dd>
            </div>
            <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
              <dt className="text-sm font-medium text-muted-foreground">Items ordered</dt>
              <dd className="mt-2 text-2xl font-bold tracking-tight tabular-nums">{itemCount}</dd>
            </div>
            <div className="rounded-xl border border-primary/20 bg-accent p-4 shadow-sm sm:p-5">
              <dt className="text-sm font-medium text-accent-foreground">Total order value</dt>
              <dd className="mt-2 break-words text-2xl font-bold tracking-tight text-primary tabular-nums">
                {formatCurrency(orderValue)}
              </dd>
            </div>
          </dl>

          <section aria-label="Order history" className="space-y-4">
            <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
                <div className="min-w-0">
                  <label htmlFor="order-search" className="mb-1.5 block text-sm font-medium">Search orders</label>
                  <div className="relative">
                    <Search size={17} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="order-search"
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Order ID or product name"
                      className="min-h-11 w-full rounded-lg border py-2 pr-3 pl-10 text-sm placeholder:text-muted-foreground"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="order-payment" className="mb-1.5 block text-sm font-medium">Payment method</label>
                  <select
                    id="order-payment"
                    value={paymentFilter}
                    onChange={(event) => {
                      const value = event.target.value;
                      if (value === "all" || value === "cod" || value === "simulated") {
                        setPaymentFilter(value);
                      }
                    }}
                    className="min-h-11 w-full rounded-lg border px-3 text-sm"
                  >
                    <option value="all">All methods</option>
                    <option value="cod">Cash on delivery</option>
                    <option value="simulated">Simulated online</option>
                  </select>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                <p aria-live="polite" className="text-sm text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{visibleOrders.length}</span> of {orders.length} {orders.length === 1 ? "order" : "orders"}
                </p>
                {(search !== "" || paymentFilter !== "all") && (
                  <button type="button" onClick={clearFilters} className="min-h-10 rounded-md px-2 text-sm font-semibold text-primary hover:bg-accent">
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {visibleOrders.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-xl border bg-card px-5 py-12 text-center">
                <Search size={32} strokeWidth={1.5} className="text-muted-foreground" aria-hidden="true" />
                <h2 className="text-lg font-semibold">No matching orders</h2>
                <p className="text-sm text-muted-foreground">Try a different order ID, product name or payment method.</p>
                <button type="button" onClick={clearFilters} className="min-h-11 rounded-lg border px-4 text-sm font-semibold hover:bg-muted">
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-5">
                {visibleOrders.map((order) => <OrderCard key={order.id} order={order} />)}
              </div>
            )}
          </section>
        </>
      )}

      <aside className="flex items-start gap-3 rounded-lg border bg-card px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        <ReceiptText size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        <p>
          <span className="font-semibold text-foreground">Demo order history.</span>{" "}
          Receipts are stored on this browser (up to 100). If browser storage is unavailable, they may disappear after refresh. No real payments or shipment tracking.
        </p>
      </aside>
    </div>
  );
}
