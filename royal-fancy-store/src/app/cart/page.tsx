"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PriceBreakdown } from "@/components/price-breakdown";
import { useCart } from "@/lib/store/cart";
import { formatCurrency } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeItem, saveForLater, moveToCart, couponCode, setCouponCode } = useCart();
  const cartItems = items.filter((item) => !item.savedForLater);
  const savedItems = items.filter((item) => item.savedForLater);

  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-black">Shopping Cart</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          {cartItems.map((item) => (
            <div key={item.id} className="panel grid gap-4 p-4 sm:grid-cols-[120px_1fr]">
              <div className="relative aspect-square overflow-hidden rounded-md bg-slate-100">
                <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
              </div>
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`/products/${item.id}`} className="font-black hover:text-royal-700">{item.name}</Link>
                    <p className="mt-1 text-sm text-slate-500">{item.sku}</p>
                    <p className="mt-2 font-black">{formatCurrency(item.discountPrice)}</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-coral" aria-label="Remove product"><Trash2 size={20} /></button>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center rounded-md border border-slate-200 dark:border-slate-700">
                    <button className="p-2" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease"><Minus size={16} /></button>
                    <span className="w-10 text-center font-bold">{item.quantity}</span>
                    <button className="p-2" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase"><Plus size={16} /></button>
                  </div>
                  <button className="font-bold text-royal-700" onClick={() => saveForLater(item.id)}>Save For Later</button>
                </div>
              </div>
            </div>
          ))}
          {cartItems.length === 0 && <div className="panel p-8 text-center">Your cart is empty. <Link href="/products" className="font-bold text-royal-700">Start shopping</Link></div>}
          {savedItems.length > 0 && (
            <div className="panel p-5">
              <h2 className="text-xl font-black">Saved For Later</h2>
              <div className="mt-4 grid gap-3">
                {savedItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3">
                    <span className="font-semibold">{item.name}</span>
                    <button className="font-bold text-royal-700" onClick={() => moveToCart(item.id)}>Move to Cart</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <aside className="grid h-max gap-4">
          <div className="panel p-5">
            <label className="text-sm font-bold">Coupon Code</label>
            <input value={couponCode} onChange={(event) => setCouponCode(event.target.value)} className="input mt-2" placeholder="Try ROYAL10" />
          </div>
          <PriceBreakdown items={items} couponCode={couponCode} />
          <Link href="/checkout" className="btn-primary w-full">Proceed To Checkout</Link>
        </aside>
      </div>
    </div>
  );
}
