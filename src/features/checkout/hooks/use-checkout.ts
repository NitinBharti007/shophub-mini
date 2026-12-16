"use client";

import { useMutation } from "@tanstack/react-query";

import { submitCheckout } from "../api/submit-checkout";

export function useCheckout() {
  return useMutation({
    mutationKey: ["checkout", "validate"],

    mutationFn: submitCheckout,

    retry: false,
  });
}
