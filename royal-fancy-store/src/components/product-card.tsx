"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/lib/store/cart";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((state) => state.addItem);
  const toggleWishlist = useCart((state) => state.toggleWishlist);
  const wishlist = useCart((state) => state.wishlist);
  const wished = wishlist.includes(product.id);

  return (
    <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-950">
      <Link href={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-100">
        <Image src={product.images[0]} alt={product.name} fill className="object-cover transition duration-300 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
        {product.discountPrice < product.price && (
          <span className="absolute left-3 top-3 rounded-md bg-coral px-2 py-1 text-xs font-bold text-white">
            {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
          </span>
        )}
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase text-royal-600">{product.category}</p>
            <Link href={`/products/${product.id}`} className="mt-1 line-clamp-2 font-bold hover:text-royal-700">
              {product.name}
            </Link>
          </div>
          <button
            onClick={() => toggleWishlist(product.id)}
            className="rounded-full border border-slate-200 p-2 text-slate-500 hover:text-coral dark:border-slate-700"
            aria-label="Toggle wishlist"
          >
            <Heart size={18} fill={wished ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1 rounded-md bg-leaf px-2 py-1 font-bold text-white">
            {product.rating} <Star size={13} fill="currentColor" />
          </span>
          <span className="text-slate-500">({product.reviewsCount})</span>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <span className="text-lg font-black">{formatCurrency(product.discountPrice)}</span>
          <span className="text-sm text-slate-400 line-through">{formatCurrency(product.price)}</span>
        </div>
        <button
          className="btn-primary mt-4 w-full"
          onClick={() => {
            addItem(product);
            toast.success("Added to cart");
          }}
          disabled={product.stock <= 0 || product.status !== "Active"}
        >
          <ShoppingCart size={18} /> Add To Cart
        </button>
      </div>
    </div>
  );
}
