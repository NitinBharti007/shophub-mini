import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

import { QueryProvider } from "@/shared/providers/query-provider";

import "./globals.css";
import { CartCount, CartHydration } from "@/features/cart";

export const metadata: Metadata = {
  title: {
    default: "ShopHub Mini",
    template: "%s | ShopHub Mini",
  },
  description: "Discover, explore and shop your favourite products.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <CartHydration />
          <div className="flex min-h-dvh flex-col">
            <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
              <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
                <Link
                  href="/products"
                  className="text-xl font-bold tracking-tight"
                >
                  Shop<span className="text-primary">Hub</span>
                </Link>

                <nav
                  aria-label="Main navigation"
                  className="flex items-center gap-6"
                >
                  <Link
                    href="/cart"
                    className="transition-colors hover:text-primary"
                  >
                    <CartCount />
                  </Link>
                </nav>
              </div>
            </header>

            <div className="flex-1">{children}</div>

            <footer className="border-t">
              <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-muted-foreground sm:px-6">
                © ShopHub Mini. All rights reserved.
              </div>
            </footer>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
