import Link from "next/link";
import { getCatalogCategories, getCatalogProducts } from "@/lib/server/catalog";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const [categories, products] = await Promise.all([getCatalogCategories(), getCatalogProducts()]);
  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-black">Categories</h1>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const count = products.filter((product) => product.category === category).length;
          return (
            <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} className="panel p-6 hover:border-royal-300">
              <h2 className="text-xl font-black">{category}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{count} products available</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
