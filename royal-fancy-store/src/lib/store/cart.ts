"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "../types";

type CartState = {
  items: CartItem[];
  wishlist: string[];
  couponCode: string;
  addItem: (product: Product) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  saveForLater: (id: string) => void;
  moveToCart: (id: string) => void;
  toggleWishlist: (id: string) => void;
  setCouponCode: (code: string) => void;
  clearCart: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      wishlist: [],
      couponCode: "",
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === product.id);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock), savedForLater: false } : item
              )
            };
          }
          return { items: [...state.items, { ...product, quantity: 1 }] };
        }),
      updateQuantity: (id, quantity) =>
        set((state) => ({ items: state.items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)) })),
      removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      saveForLater: (id) => set((state) => ({ items: state.items.map((item) => (item.id === id ? { ...item, savedForLater: true } : item)) })),
      moveToCart: (id) => set((state) => ({ items: state.items.map((item) => (item.id === id ? { ...item, savedForLater: false } : item)) })),
      toggleWishlist: (id) =>
        set((state) => ({ wishlist: state.wishlist.includes(id) ? state.wishlist.filter((item) => item !== id) : [...state.wishlist, id] })),
      setCouponCode: (code) => set({ couponCode: code }),
      clearCart: () => set({ items: [], couponCode: "" })
    }),
    { name: "royal-fancy-store-cart" }
  )
);
