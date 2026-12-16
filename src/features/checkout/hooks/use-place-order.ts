"use client";

import { useMutation } from "@tanstack/react-query";
import { placeOrderRequest } from "../api/place-order";

export function usePlaceOrder() {
  return useMutation({
    mutationKey: ["orders", "create"],
    mutationFn: ({ payload, key }: {
      payload: Parameters<typeof placeOrderRequest>[0];
      key: string;
    }) => placeOrderRequest(payload, key),
    retry: false,
    gcTime: 0,
  });
}
