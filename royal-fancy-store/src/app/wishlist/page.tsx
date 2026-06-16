"use client";

import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/sample-data";
import { useCart } from "@/lib/store/cart";

export default function WishlistPage() {
  const wishlist = useCart((state) => state.wishlist);
  const wishedProducts = products.filter((product) => wishlist.includes(product.id));
  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-black">Wishlist</h1>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {wishedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {!wishedProducts.length && <div className="panel mt-6 p-8 text-center">No wishlist products yet.</div>}
    </div>
  );
}
