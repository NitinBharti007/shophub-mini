import { CheckoutView } from "@/features/checkout";

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Checkout</h1>

      <CheckoutView />
    </main>
  );
}
