"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { checkoutFormSchema } from "../model/checkout.schema";
import type { CheckoutFormValues } from "../model/checkout.types";

export function CheckoutForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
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

  function onSubmit(data: CheckoutFormValues) {
    // API integration will be added later.
    // Avoid logging customer details.
  }

  const inputClass = "w-full rounded-md border bg-background px-3 py-2";

  const errorClass = "text-sm text-red-600";

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Customer Information */}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Contact Information</h2>

        <div className="space-y-1">
          <label htmlFor="fullName">Full name</label>

          <input
            id="fullName"
            autoComplete="name"
            placeholder="Enter full name"
            className={inputClass}
            aria-invalid={!!errors.customer?.fullName}
            {...register("customer.fullName")}
          />

          <p className={errorClass}>{errors.customer?.fullName?.message}</p>
        </div>

        <div className="space-y-1">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            aria-invalid={!!errors.customer?.email}
            {...register("customer.email")}
          />

          <p className={errorClass}>{errors.customer?.email?.message}</p>
        </div>

        <div className="space-y-1">
          <label htmlFor="phone">Mobile number</label>

          <input
            id="phone"
            type="tel"
            autoComplete="tel-national"
            placeholder="Enter 10-digit mobile number"
            className={inputClass}
            aria-invalid={!!errors.customer?.phone}
            {...register("customer.phone")}
          />

          <p className={errorClass}>{errors.customer?.phone?.message}</p>
        </div>
      </section>

      {/* Shipping Address */}

      <section className="space-y-4 border-t pt-6">
        <h2 className="text-xl font-semibold">Shipping Address</h2>

        <div className="space-y-1">
          <label htmlFor="addressLine1">Address line 1</label>

          <input
            id="addressLine1"
            autoComplete="address-line1"
            placeholder="House number, street address"
            className={inputClass}
            {...register("shippingAddress.addressLine1")}
          />

          <p className={errorClass}>
            {errors.shippingAddress?.addressLine1?.message}
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="addressLine2">Address line 2 (optional)</label>

          <input
            id="addressLine2"
            autoComplete="address-line2"
            placeholder="Apartment, landmark"
            className={inputClass}
            {...register("shippingAddress.addressLine2")}
          />

          <p className={errorClass}>
            {errors.shippingAddress?.addressLine2?.message}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor="city">City</label>

            <input
              id="city"
              autoComplete="address-level2"
              placeholder="Enter city"
              className={inputClass}
              {...register("shippingAddress.city")}
            />

            <p className={errorClass}>
              {errors.shippingAddress?.city?.message}
            </p>
          </div>

          <div className="space-y-1">
            <label htmlFor="state">State</label>

            <input
              id="state"
              autoComplete="address-level1"
              placeholder="Enter state"
              className={inputClass}
              {...register("shippingAddress.state")}
            />

            <p className={errorClass}>
              {errors.shippingAddress?.state?.message}
            </p>
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="postalCode">PIN code</label>

          <input
            id="postalCode"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="Enter 6-digit PIN code"
            className={inputClass}
            {...register("shippingAddress.postalCode")}
          />

          <p className={errorClass}>
            {errors.shippingAddress?.postalCode?.message}
          </p>
        </div>
      </section>

      {/* Payment Method */}

      <fieldset className="space-y-3 border-t pt-6">
        <legend className="text-xl font-semibold">Payment Method</legend>

        <label className="flex cursor-pointer items-center gap-3 rounded-md border p-4">
          <input type="radio" value="cod" {...register("paymentMethod")} />

          <span>Cash on delivery</span>
        </label>

        <label className="flex cursor-pointer items-center gap-3 rounded-md border p-4">
          <input
            type="radio"
            value="simulated"
            {...register("paymentMethod")}
          />

          <span>Simulated online payment</span>
        </label>

        <p className={errorClass}>{errors.paymentMethod?.message}</p>
      </fieldset>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? "Validating..." : "Continue"}
      </button>

      {isSubmitSuccessful && (
        <p role="status" className="text-sm text-green-600">
          Form submitted successfully. No order has been placed yet.
        </p>
      )}
    </form>
  );
}
