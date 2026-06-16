"use client";

import { Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/store/cart";
import { Product } from "@/lib/types";

export function ProductActions({ product }: { product: Product }) {
  const addItem = useCart((state) => state.addItem);
  const toggleWishlist = useCart((state) => state.toggleWishlist);
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <button className="btn-primary" onClick={() => { addItem(product); toast.success("Added to cart"); }}>
        <ShoppingCart size={18} /> Add To Cart
      </button>
      <button className="btn-secondary" onClick={() => { toggleWishlist(product.id); toast.success("Wishlist updated"); }}>
        <Heart size={18} /> Wishlist
      </button>
    </div>
  );
}
