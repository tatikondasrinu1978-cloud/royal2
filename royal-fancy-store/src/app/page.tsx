import Link from "next/link";
import { Clock, ShieldCheck, Truck } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { getCatalogCategories, getCatalogProducts } from "@/lib/server/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, categories] = await Promise.all([getCatalogProducts(), getCatalogCategories()]);
  const featured = products.filter((product) => product.featured);
  const bestSellers = products.filter((product) => product.bestSeller);
  const newArrivals = products.filter((product) => product.newArrival);

  return (
    <div>
      <section className="bg-white dark:bg-slate-950">
        <div className="container-page grid min-h-[560px] items-center gap-10 py-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="font-bold uppercase tracking-wide text-coral">Flash Sale Live</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-ink dark:text-white sm:text-5xl lg:text-6xl">
              Royal Fancy Store
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Premium jewellery, cosmetics, gifts, bags, and fancy accessories from Chirala with UPI, COD, WhatsApp ordering, and local support.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">Shop Now</Link>
              <Link href="/categories" className="btn-secondary">Explore Categories</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.slice(0, 4).map((product) => (
              <Link href={`/products/${product.id}`} key={product.id} className="relative min-h-44 overflow-hidden rounded-lg bg-slate-100 p-5 shadow-soft dark:bg-slate-900">
                <img src={product.images[0]} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/5" />
                <div className="relative mt-24 text-white">
                  <p className="text-xs font-bold uppercase">{product.category}</p>
                  <h2 className="font-black">{product.name}</h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Truck, title: "Fast Local Delivery", text: "Reliable delivery support for Chirala and nearby areas." },
            { icon: ShieldCheck, title: "Secure Payments", text: "UPI, QR code, Razorpay, and cash on delivery options." },
            { icon: Clock, title: "Instant Order Alerts", text: "WhatsApp and email notifications for every order update." }
          ].map((item) => (
            <div key={item.title} className="panel flex gap-4 p-5">
              <item.icon className="text-royal-600" />
              <div>
                <h3 className="font-black">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black">Shop By Category</h2>
          <Link href="/categories" className="font-bold text-royal-700">View All</Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((category) => (
            <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} className="panel p-4 text-center font-bold hover:border-royal-300">
              {category}
            </Link>
          ))}
        </div>
      </section>

      <ProductSection title="Featured Products" products={featured} />
      <ProductSection title="Best Sellers" products={bestSellers} />
      <ProductSection title="New Arrivals" products={newArrivals} />

      <section className="container-page py-12">
        <div className="rounded-lg bg-ink p-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-black">Subscribe for offers</h2>
            <p className="mt-2 text-slate-300">Get new arrivals, flash sale alerts, and coupon codes.</p>
          </div>
          <form className="mt-5 flex gap-2 md:mt-0">
            <input className="input text-slate-900" type="email" placeholder="Email address" />
            <button className="btn-primary" type="button">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}

function ProductSection({ title, products: sectionProducts }: { title: string; products: Awaited<ReturnType<typeof getCatalogProducts>> }) {
  return (
    <section className="container-page py-8">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black">{title}</h2>
        <Link href="/products" className="font-bold text-royal-700">See More</Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {sectionProducts.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
