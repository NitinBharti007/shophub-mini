import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CartHydration } from "@/features/cart";
import { QueryProvider } from "@/shared/providers/query-provider";

import { SiteHeader } from "./_components/site-header";

import "./globals.css";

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
            <SiteHeader />

            <div className="flex-1">{children}</div>

            <footer className="border-t bg-card">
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
