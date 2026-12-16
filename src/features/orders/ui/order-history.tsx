"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";

import { useOrderHistory } from "../hooks/use-order-history";
import type { OrderPaymentMethod } from "../model/order.types";
import { OrderCard } from "./order-card";

type PaymentFilter = "" | OrderPaymentMethod;

export function OrderHistory() {
  const { isHydrated, orders } = useOrderHistory();

  const [search, setSearch] = useState("");
  const [payment, setPayment] = useState<PaymentFilter>("");
  const searchRef = useRef<HTMLInputElement>(null);

  const searchTerm = search.trim().toLowerCase().replace(/^#/, "");

  const visibleOrders = orders.filter((order) => {
    const matchesPayment = !payment || order.paymentMethod === payment;
    const matchesSearch =
      !searchTerm ||
      order.id.toLowerCase().includes(searchTerm) ||
      order.items.some((item) => item.name.toLowerCase().includes(searchTerm));

    return matchesPayment && matchesSearch;
  });

  const hasActiveFilters = Boolean(search || payment);

  function resetFilters() {
    setSearch("");
    setPayment("");
  }

  function clearSearch() {
    setSearch("");
    searchRef.current?.focus();
  }

  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          My Orders
        </h1>

        <p className="text-sm text-muted-foreground">
          View your past orders and payment details.
        </p>
      </div>

      {!isHydrated ? (
        <div role="status" aria-label="Loading orders" className="space-y-3">
          {Array.from({ length: 2 }, (_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="space-y-4 rounded-xl border bg-card p-4 motion-safe:animate-pulse sm:p-5"
            >
              <div className="h-5 w-40 rounded bg-muted" />
              <div className="h-4 w-1/2 rounded bg-muted" />
              <div className="border-t pt-4">
                <div className="h-5 w-3/4 rounded bg-muted" />
              </div>
              <div className="h-5 w-28 rounded bg-muted" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center gap-5 rounded-xl border bg-card px-5 py-16 text-center sm:py-24">
          <div className="flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight">
              No orders yet
            </h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              Your orders will appear here after you complete checkout.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse products
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_240px]">
              <div className="min-w-0 space-y-2">
                <div className="flex min-h-12 items-center gap-3 rounded-lg border bg-card px-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
                  <Search
                    size={19}
                    strokeWidth={1.8}
                    className="shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />

                  <Input
                    ref={searchRef}
                    aria-label="Search orders by ID or product name"
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search orders..."
                    className="h-auto flex-1 border-0 bg-transparent px-0 py-3 focus-visible:ring-0 [&::-webkit-search-cancel-button]:hidden"
                  />

                  {search && (
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Clear search"
                      onClick={clearSearch}
                      className="size-8 text-muted-foreground"
                    >
                      <X size={17} aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </div>

              <div className="min-w-0 space-y-2">
                <div className="relative flex min-h-12 items-center rounded-lg border bg-card transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
                  <SlidersHorizontal
                    size={18}
                    strokeWidth={1.8}
                    className="pointer-events-none absolute left-3 text-muted-foreground"
                    aria-hidden="true"
                  />

                  <select
                    aria-label="Filter orders by payment method"
                    value={payment}
                    onChange={(event) => {
                      const value = event.target.value;
                      if (value === "" || value === "cod" || value === "simulated") {
                        setPayment(value);
                      }
                    }}
                    className="min-h-12 w-full cursor-pointer appearance-none rounded-lg bg-transparent py-3 pl-10 pr-10 text-sm outline-none focus-visible:outline-none"
                  >
                    <option value="">All payment methods</option>
                    <option value="cod">Cash on delivery</option>
                    <option value="simulated">Simulated online</option>
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-3 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex justify-end border-t pt-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-primary hover:bg-accent"
                >
                  <X size={15} aria-hidden="true" />
                  Reset filters
                </button>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p aria-live="polite" className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {visibleOrders.length}
                </span>{" "}
                {visibleOrders.length === 1 ? "order found" : "orders found"}
              </p>

              <Link
                href="/products"
                className="inline-flex min-h-10 items-center gap-2 rounded-md px-2 text-sm font-medium text-primary transition-colors hover:bg-accent"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                Continue shopping
              </Link>
            </div>

            {visibleOrders.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-xl border bg-card px-5 py-14 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <Search size={28} strokeWidth={1.7} aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-lg font-semibold">No orders found</h2>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Try a different search or payment method.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {visibleOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        Demo receipts are stored in this browser (up to 100). No real payments
        or shipment tracking. Receipts may disappear if browser storage is unavailable.
      </p>
    </section>
  );
}
