"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LayoutGrid, ReceiptText, Store } from "lucide-react";

import { CartCount } from "@/features/cart";

export function SiteHeader() {
  const pathname = usePathname();

  const isProductsActive = pathname === "/products";

  const isCartActive = pathname === "/cart";
  const isOrdersActive = pathname === "/orders";

  const navClasses =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 sm:px-3 text-sm font-medium transition-colors";

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1 px-2 sm:gap-2 sm:px-6">
        {/* Brand */}
        <Link
          href="/products"
          className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2.5"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Store size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>

          <span className="text-base font-bold tracking-tight sm:text-xl">
            Shop
            <span className="text-primary">Hub</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-1 sm:gap-2"
        >
          <Link
            href="/products"
            aria-current={isProductsActive ? "page" : undefined}
            className={`${navClasses} ${
              isProductsActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <LayoutGrid size={18} strokeWidth={1.8} aria-hidden="true" />

            <span className="sr-only sm:not-sr-only">Products</span>
          </Link>

          <Link
            href="/orders"
            aria-current={isOrdersActive ? "page" : undefined}
            className={`${navClasses} ${isOrdersActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"} max-sm:px-2`}
          >
            <ReceiptText size={18} aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Orders</span>
          </Link>

          <Link
            href="/cart"
            aria-current={isCartActive ? "page" : undefined}
            className={`${navClasses} ${
              isCartActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <CartCount />
          </Link>
        </nav>
      </div>
    </header>
  );
}
