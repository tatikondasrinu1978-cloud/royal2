import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { getCatalogProducts, getProductReviews } from "@/lib/server/catalog";
import { formatCurrency } from "@/lib/utils";
import { ProductActions } from "./product-actions";

export const dynamic = "force-dynamic";

export default async function ProductDetailsPage({ params }: { params: { id: string } }) {
  const products = await getCatalogProducts();
  const product = products.find((item) => item.id === params.id);
  if (!product) notFound();
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  const productReviews = await getProductReviews(product.id);

  return (
    <div className="container-page py-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="grid gap-4 md:grid-cols-[96px_1fr]">
          <div className="hidden gap-3 md:grid">
            {product.images.map((image) => (
              <div key={image} className="relative aspect-square overflow-hidden rounded-lg border border-slate-200">
                <Image src={image} alt={product.name} fill className="object-cover" />
              </div>
            ))}
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-100">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" priority />
          </div>
        </div>
        <div>
          <Link href={`/products?category=${encodeURIComponent(product.category)}`} className="font-bold uppercase text-royal-700">{product.category}</Link>
          <h1 className="mt-2 text-3xl font-black">{product.name}</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">{product.description}</p>
          <div className="mt-5 flex items-end gap-3">
            <span className="text-3xl font-black">{formatCurrency(product.discountPrice)}</span>
            <span className="text-lg text-slate-400 line-through">{formatCurrency(product.price)}</span>
          </div>
          <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <p><strong>SKU:</strong> {product.sku}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Rating:</strong> {product.rating}/5</p>
            <p><strong>Status:</strong> {product.status}</p>
          </div>
          <ProductActions product={product} />
        </div>
      </div>
      <section className="mt-10">
        <h2 className="text-2xl font-black">Product Reviews</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {productReviews.length ? productReviews.map((review) => (
            <div key={review.id} className="panel p-5">
              <div className="font-black">{review.name} · {review.rating}/5</div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{review.comment}</p>
            </div>
          )) : <div className="panel p-5">No reviews yet. Be the first customer to review this product.</div>}
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-black">Related Products</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </div>
  );
}
