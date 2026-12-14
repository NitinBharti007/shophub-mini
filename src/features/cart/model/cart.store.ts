"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { CartStore } from "./cart.types";

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          if (product.stock <= 0) {
            return state;
          }

          const existingItem = state.items.find(
            (item) => item.productId === product.productId,
          );

          if (existingItem) {
            if (existingItem.quantity >= product.stock) {
              return state;
            }

            return {
              items: state.items.map((item) =>
                item.productId === product.productId
                  ? {
                      ...item,
                      stock: product.stock,
                      quantity: item.quantity + 1,
                    }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                ...product,
                quantity: 1,
              },
            ],
          };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      increaseQuantity: (productId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.quantity < item.stock
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item,
          ),
        })),

      decreaseQuantity: (productId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.quantity > 1
              ? {
                  ...item,
                  quantity: item.quantity - 1,
                }
              : item,
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),

    {
      name: "shophub-cart",

      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        items: state.items,
      }),

      skipHydration: true,
    },
  ),
);
