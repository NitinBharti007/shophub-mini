import type { CartState } from "./cart.types";

export function selectCartItemCount(state: CartState): number {
  return state.items.reduce((total, item) => total + item.quantity, 0);
}

export function selectCartTotal(state: CartState): number {
  return state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}
