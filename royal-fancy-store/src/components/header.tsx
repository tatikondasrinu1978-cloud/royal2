"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Moon, Search, ShoppingCart, Sun, UserRound, X } from "lucide-react";
import { useMemo, useState } from "react";
import { products } from "@/lib/sample-data";
import { useCart } from "@/lib/store/cart";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/products", label: "Products" },
  { href: "/tracking", label: "Track Order" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const items = useCart((state) => state.items);
  const wishlist = useCart((state) => state.wishlist);
  const count = items.filter((item) => !item.savedForLater).reduce((sum, item) => sum + item.quantity, 0);
  const suggestions = useMemo(
    () => (query.length > 1 ? products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5) : []),
    [query]
  );

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    if (query.trim()) router.push(`/products?search=${encodeURIComponent(query.trim())}`);
  }

  function toggleTheme() {
    document.documentElement.classList.toggle("dark");
    setDark(document.documentElement.classList.contains("dark"));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="container-page flex h-16 items-center gap-4">
        <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={24} />
        </button>
        <Link href="/" className="min-w-max text-lg font-black text-royal-700 dark:text-royal-100">
          Royal Fancy Store
        </Link>
        <form onSubmit={submitSearch} className="relative hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="input pl-10"
            placeholder="Search jewellery, cosmetics, gifts..."
          />
          {suggestions.length > 0 && (
            <div className="panel absolute left-0 right-0 top-12 z-50 overflow-hidden">
              {suggestions.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`} className="block px-4 py-3 text-sm hover:bg-slate-50 dark:hover:bg-slate-900">
                  {product.name}
                </Link>
              ))}
            </div>
          )}
        </form>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn("rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:text-royal-700 dark:text-slate-300", pathname === link.href && "bg-royal-50 text-royal-700 dark:bg-slate-900")}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button onClick={toggleTheme} className="btn-secondary hidden px-3 md:inline-flex" aria-label="Toggle dark mode">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <Link href="/wishlist" className="btn-secondary px-3" aria-label="Wishlist">
          <Heart size={18} />
          <span className="hidden sm:inline">{wishlist.length}</span>
        </Link>
        <Link href="/profile" className="btn-secondary hidden px-3 sm:inline-flex" aria-label="Profile">
          <UserRound size={18} />
        </Link>
        <Link href="/cart" className="btn-primary px-3" aria-label="Cart">
          <ShoppingCart size={18} />
          <span>{count}</span>
        </Link>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={() => setOpen(false)}>
          <div className="h-full w-80 max-w-[85vw] bg-white p-5 dark:bg-slate-950" onClick={(event) => event.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between">
              <span className="font-black text-royal-700">Royal Fancy Store</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={24} />
              </button>
            </div>
            <div className="grid gap-2">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 font-semibold hover:bg-slate-100 dark:hover:bg-slate-900">
                  {link.label}
                </Link>
              ))}
              <Link href="/admin" className="rounded-md px-3 py-3 font-semibold hover:bg-slate-100 dark:hover:bg-slate-900">
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
