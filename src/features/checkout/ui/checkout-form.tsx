"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { formatCurrency } from "@/shared/utils/format-currency";

import { useCheckout } from "../hooks/use-checkout";
import { checkoutFormSchema } from "../model/checkout.schema";

import type {
  CheckoutFormValues,
  CheckoutItem,
  CheckoutRequest,
} from "../model/checkout.types";

interface CheckoutFormProps {
  items: CheckoutItem[];
}

export function CheckoutForm({ items }: CheckoutFormProps) {
  const checkout = useCheckout();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),

    mode: "onBlur",

    defaultValues: {
      customer: {
        fullName: "",
        email: "",
        phone: "",
      },

      shippingAddress: {
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
      },

      paymentMethod: "cod",
    },
  });

  const isPending = isSubmitting || checkout.isPending;

  async function onSubmit(data: CheckoutFormValues) {
    const payload: CheckoutRequest = {
      ...data,
      items,
    };

    try {
      await checkout.mutateAsync(payload);
    } catch (error) {
      setError("root.server", {
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    }
  }

  const inputClass =
    "w-full min-h-11 rounded-lg border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 aria-invalid:border-red-500";

  const labelClass = "text-sm font-medium";

  const errorClass = "text-sm text-red-600";

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit, () => checkout.reset())}
      className="space-y-6"
    >
      {/* Contact Information */}

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Contact Information
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Enter your contact details for this order.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="fullName" className={labelClass}>
            Full name
          </label>

          <input
            id="fullName"
            autoComplete="name"
            placeholder="Enter full name"
            className={inputClass}
            aria-invalid={!!errors.customer?.fullName}
            aria-describedby="fullName-error"
            {...register("customer.fullName")}
          />

          <p id="fullName-error" className={errorClass}>
            {errors.customer?.fullName?.message}
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            aria-invalid={!!errors.customer?.email}
            aria-describedby="email-error"
            {...register("customer.email")}
          />

          <p id="email-error" className={errorClass}>
            {errors.customer?.email?.message}
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="phone" className={labelClass}>
            Mobile number
          </label>

          <input
            id="phone"
            type="tel"
            autoComplete="tel-national"
            placeholder="Enter 10-digit mobile number"
            className={inputClass}
            aria-invalid={!!errors.customer?.phone}
            aria-describedby="phone-error"
            {...register("customer.phone")}
          />

          <p id="phone-error" className={errorClass}>
            {errors.customer?.phone?.message}
          </p>
        </div>
      </section>

      {/* Shipping Address */}

      <section className="space-y-4 border-t pt-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Shipping Address
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Enter the address where you want your order delivered.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="addressLine1" className={labelClass}>
            Address line 1
          </label>

          <input
            id="addressLine1"
            autoComplete="address-line1"
            placeholder="House number, street address"
            className={inputClass}
            aria-invalid={!!errors.shippingAddress?.addressLine1}
            aria-describedby="addressLine1-error"
            {...register("shippingAddress.addressLine1")}
          />

          <p id="addressLine1-error" className={errorClass}>
            {errors.shippingAddress?.addressLine1?.message}
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="addressLine2" className={labelClass}>
            Address line 2{" "}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </label>

          <input
            id="addressLine2"
            autoComplete="address-line2"
            placeholder="Apartment, landmark"
            className={inputClass}
            aria-invalid={!!errors.shippingAddress?.addressLine2}
            aria-describedby="addressLine2-error"
            {...register("shippingAddress.addressLine2")}
          />

          <p id="addressLine2-error" className={errorClass}>
            {errors.shippingAddress?.addressLine2?.message}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="city" className={labelClass}>
              City
            </label>

            <input
              id="city"
              autoComplete="address-level2"
              placeholder="Enter city"
              className={inputClass}
              aria-invalid={!!errors.shippingAddress?.city}
              aria-describedby="city-error"
              {...register("shippingAddress.city")}
            />

            <p id="city-error" className={errorClass}>
              {errors.shippingAddress?.city?.message}
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="state" className={labelClass}>
              State
            </label>

            <input
              id="state"
              autoComplete="address-level1"
              placeholder="Enter state"
              className={inputClass}
              aria-invalid={!!errors.shippingAddress?.state}
              aria-describedby="state-error"
              {...register("shippingAddress.state")}
            />

            <p id="state-error" className={errorClass}>
              {errors.shippingAddress?.state?.message}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="postalCode" className={labelClass}>
            PIN code
          </label>

          <input
            id="postalCode"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="Enter 6-digit PIN code"
            className={inputClass}
            aria-invalid={!!errors.shippingAddress?.postalCode}
            aria-describedby="postalCode-error"
            {...register("shippingAddress.postalCode")}
          />

          <p id="postalCode-error" className={errorClass}>
            {errors.shippingAddress?.postalCode?.message}
          </p>
        </div>
      </section>

      {/* Payment Method */}

      <fieldset className="space-y-3 border-t pt-6">
        <legend className="text-lg font-semibold tracking-tight">
          Payment Method
        </legend>

        <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-accent">
          <input
            type="radio"
            value="cod"
            className="mt-1 accent-primary"
            {...register("paymentMethod")}
          />

          <span className="space-y-1">
            <span className="block text-sm font-medium">Cash on delivery</span>

            <span className="block text-xs text-muted-foreground">
              Pay when your order is delivered.
            </span>
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-accent">
          <input
            type="radio"
            value="simulated"
            className="mt-1 accent-primary"
            {...register("paymentMethod")}
          />

          <span className="space-y-1">
            <span className="block text-sm font-medium">
              Simulated online payment
            </span>

            <span className="block text-xs text-muted-foreground">
              Demo payment. No real money will be charged.
            </span>
          </span>
        </label>

        <p className={errorClass}>{errors.paymentMethod?.message}</p>
      </fieldset>

      {/* Server Error */}

      {errors.root?.server?.message && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {errors.root.server.message}
        </div>
      )}

      {/* Submit Button */}

      <button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending && (
          <span
            className="size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin"
            aria-hidden="true"
          />
        )}

        {isPending ? "Validating checkout..." : "Validate checkout"}
      </button>

      {/* Successful Server Validation */}

      {checkout.isSuccess && checkout.data && (
        <div
          role="status"
          className="space-y-4 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800"
        >
          <div>
            <h3 className="font-semibold">Checkout verified successfully</h3>

            <p className="mt-1 text-sm">
              Product prices and stock have been verified.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>

              <span>{formatCurrency(checkout.data.subtotal)}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>

              <span>{formatCurrency(checkout.data.shippingFee)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-green-200 pt-3">
            <span className="font-semibold">Validated total</span>

            <span className="text-xl font-bold">
              {formatCurrency(checkout.data.total)}
            </span>
          </div>

          <p className="text-xs leading-relaxed">
            This is your last validated quote. Validate again after making
            changes. No order has been placed yet.
          </p>
        </div>
      )}
    </form>
  );
}
