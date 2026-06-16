import { ProductCard } from "@/components/product-card";
import { getCatalogCategories, getCatalogProducts } from "@/lib/server/catalog";

export const dynamic = "force-dynamic";

export default async function ProductsPage({ searchParams }: { searchParams: { search?: string; category?: string; sort?: string; rating?: string; max?: string } }) {
  const [products, categories] = await Promise.all([getCatalogProducts(), getCatalogCategories()]);
  const search = searchParams.search?.toLowerCase() || "";
  const category = searchParams.category || "";
  const minRating = Number(searchParams.rating || 0);
  const max = Number(searchParams.max || 0);
  let filtered = products.filter((product) => {
    const matchesSearch = !search || product.name.toLowerCase().includes(search) || product.description.toLowerCase().includes(search);
    const matchesCategory = !category || product.category === category;
    const matchesRating = product.rating >= minRating;
    const matchesPrice = !max || product.discountPrice <= max;
    return matchesSearch && matchesCategory && matchesRating && matchesPrice;
  });
  if (searchParams.sort === "price-low") filtered = filtered.sort((a, b) => a.discountPrice - b.discountPrice);
  if (searchParams.sort === "price-high") filtered = filtered.sort((a, b) => b.discountPrice - a.discountPrice);
  if (searchParams.sort === "popular") filtered = filtered.sort((a, b) => b.popularity - a.popularity);
  if (searchParams.sort === "latest") filtered = filtered.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  return (
    <div className="container-page py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-black">Products</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Search, filter, and sort every product in the Royal Fancy Store catalog.</p>
      </div>
      <form className="panel mb-6 grid gap-3 p-4 md:grid-cols-5">
        <input name="search" defaultValue={searchParams.search} className="input" placeholder="Search products" />
        <select name="category" defaultValue={category} className="input">
          <option value="">All Categories</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select name="rating" defaultValue={searchParams.rating || ""} className="input">
          <option value="">Any Rating</option>
          <option value="4">4 stars & above</option>
          <option value="4.5">4.5 stars & above</option>
        </select>
        <select name="sort" defaultValue={searchParams.sort || ""} className="input">
          <option value="">Sort</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Popularity</option>
          <option value="latest">Latest</option>
        </select>
        <button className="btn-primary" type="submit">Apply Filters</button>
      </form>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {filtered.length === 0 && <div className="panel p-8 text-center font-bold">No products matched your filters.</div>}
    </div>
  );
}
