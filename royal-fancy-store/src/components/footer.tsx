import Link from "next/link";
import { store } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="container-page grid gap-8 md:grid-cols-4">
        <div>
          <h2 className="text-lg font-black text-royal-700 dark:text-royal-100">{store.name}</h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{store.address}</p>
        </div>
        <div>
          <h3 className="font-bold">Shop</h3>
          <div className="mt-3 grid gap-2 text-sm">
            <Link href="/products">All Products</Link>
            <Link href="/categories">Categories</Link>
            <Link href="/tracking">Track Order</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Company</h3>
          <div className="mt-3 grid gap-2 text-sm">
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Support</h3>
          <p className="mt-3 text-sm">{store.phone}</p>
          <p className="text-sm">{store.email}</p>
          <Link href="/admin" className="mt-4 inline-block text-sm font-semibold text-royal-700">
            Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
