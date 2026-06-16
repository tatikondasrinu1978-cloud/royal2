"use client";

import { useEffect, useMemo, useState } from "react";
import { BarChart3, Boxes, IndianRupee, PackagePlus, Search, ShieldCheck, ShoppingBag, Users, Warehouse } from "lucide-react";
import { toast } from "sonner";
import { categories, products as sampleProducts } from "@/lib/sample-data";
import { adminOrderStatuses } from "@/lib/constants";
import { Order, Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type StatsResponse = {
  stats: Record<string, number>;
  orders: Order[];
  customers: any[];
  firebaseConfigured: boolean;
};

const emptyProduct: Product = {
  id: "",
  name: "",
  description: "",
  images: [],
  category: categories[0],
  price: 0,
  discountPrice: 0,
  stock: 0,
  sku: "",
  rating: 5,
  reviewsCount: 0,
  status: "Active",
  popularity: 0,
  featured: false,
  bestSeller: false,
  newArrival: true,
  createdAt: new Date().toISOString()
};

export function AdminDashboard() {
  const [tab, setTab] = useState("dashboard");
  const [data, setData] = useState<StatsResponse | null>(null);
  const [adminProducts, setAdminProducts] = useState<Product[]>(sampleProducts);
  const [product, setProduct] = useState<Product>(emptyProduct);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentReferences, setPaymentReferences] = useState<Record<string, string>>({});

  async function load({ silent = false } = {}) {
    const [statsRes, productsRes] = await Promise.all([fetch("/api/admin/stats"), fetch("/api/admin/products")]);
    if (statsRes.ok) setData(await statsRes.json());
    else if (!silent) toast.error("Could not load admin statistics");
    const productJson = await productsRes.json();
    setAdminProducts(productJson.products?.length ? productJson.products : sampleProducts);
  }

  useEffect(() => {
    load();
    const interval = window.setInterval(() => load({ silent: true }), 15000);
    return () => window.clearInterval(interval);
  }, []);

  const stats = data?.stats;
  const cards = useMemo(
    () => [
      { label: "Total Orders", value: stats?.totalOrders || 0, icon: ShoppingBag },
      { label: "Verified Revenue", value: formatCurrency(stats?.totalRevenue || 0), icon: IndianRupee },
      { label: "Total Customers", value: stats?.totalCustomers || 0, icon: Users },
      { label: "Total Products", value: stats?.totalProducts || adminProducts.length, icon: Boxes },
      { label: "Pending Payment", value: stats?.pendingPaymentOrders || 0, icon: ShieldCheck },
      { label: "Verification Pending", value: stats?.verificationPendingOrders || 0, icon: BarChart3 },
      { label: "Processing", value: stats?.processingOrders || 0, icon: BarChart3 },
      { label: "Low Stock", value: stats?.lowStockProducts || 0, icon: Warehouse }
    ],
    [stats, adminProducts.length]
  );

  const filteredOrders = useMemo(() => {
    const text = query.trim().toLowerCase();
    return (data?.orders || []).filter((order) => {
      const matchesStatus = statusFilter === "All" || order.status === statusFilter || order.paymentStatus === statusFilter;
      const haystack = `${order.id} ${order.customer.fullName} ${order.customer.mobile} ${order.customer.email} ${order.items.map((item) => item.name).join(" ")}`.toLowerCase();
      return matchesStatus && (!text || haystack.includes(text));
    });
  }, [data?.orders, query, statusFilter]);

  async function saveProduct(event: React.FormEvent) {
    event.preventDefault();
    const finalProduct = {
      ...product,
      id: product.id || product.sku.toLowerCase().replaceAll(" ", "-"),
      images: product.images.map((image) => image.trim()).filter(Boolean),
      createdAt: product.createdAt || new Date().toISOString()
    };
    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(finalProduct)
    });
    if (!response.ok) {
      toast.error((await response.json()).error || "Could not save product");
      return;
    }
    toast.success("Product saved");
    setProduct(emptyProduct);
    load();
  }

  async function uploadImages(files: FileList | null) {
    if (!files?.length) return;
    const form = new FormData();
    Array.from(files).forEach((file) => form.append("images", file));
    const response = await fetch("/api/admin/uploads", { method: "POST", body: form });
    const json = await response.json();
    if (!response.ok) {
      toast.error(json.error || "Image upload failed");
      return;
    }
    setProduct((current) => ({ ...current, images: [...current.images, ...json.urls] }));
    toast.success("Images uploaded");
  }

  async function updateStatus(order: Order, status: string) {
    const paymentReference = paymentReferences[order.id]?.trim();
    if (status === "Paid" && !paymentReference && !order.paymentReference) {
      toast.error("Enter a payment reference before marking this order paid");
      return;
    }
    const response = await fetch(`/api/admin/orders/${order.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        paymentReference,
        note: status === "Paid" ? `Payment verified by admin. Reference: ${paymentReference || order.paymentReference}` : undefined
      })
    });
    const json = await response.json();
    if (!response.ok) {
      toast.error(json.error || "Status update failed");
      return;
    }
    toast.success("Order status updated");
    if (json.whatsappUrl) window.open(json.whatsappUrl, "_blank", "noopener,noreferrer");
    load();
  }

  async function deleteProduct(id: string) {
    const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (!response.ok) {
      toast.error((await response.json()).error || "Could not delete product");
      return;
    }
    toast.success("Product deleted");
    load();
  }

  return (
    <div className="container-page py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black">Royal Fancy Store Admin</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Secure payment verification, orders, inventory, customers, categories, and product management.</p>
        </div>
        <button className="btn-secondary" onClick={() => fetch("/api/admin/logout", { method: "POST" }).then(() => location.assign("/admin/login"))}>Logout</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {["dashboard", "orders", "products", "customers", "categories"].map((item) => (
          <button key={item} onClick={() => setTab(item)} className={tab === item ? "btn-primary" : "btn-secondary"}>
            {item[0].toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {data && !data.firebaseConfigured && (
        <div className="panel mt-5 border-coral p-4 text-sm text-coral">Firebase Admin service account variables are required for live orders, customers, payments, inventory, and product writes.</div>
      )}

      {tab === "dashboard" && (
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div key={card.label} className="panel p-5">
              <card.icon className="text-royal-600" />
              <p className="mt-4 text-sm text-slate-500">{card.label}</p>
              <p className="mt-1 text-2xl font-black">{card.value}</p>
            </div>
          ))}
        </section>
      )}

      {tab === "orders" && (
        <section className="mt-6 grid gap-4">
          <div className="panel grid gap-3 p-4 md:grid-cols-[1fr_220px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="input pl-10" placeholder="Search by order ID, customer, phone, email, or product" />
            </div>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="input">
              <option>All</option>
              {adminOrderStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </div>

          {filteredOrders.map((order) => (
            <div key={order.id} className="panel p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-black">{order.id}</h2>
                  <p className="text-sm">{order.customer.fullName} - {order.customer.mobile}</p>
                  <p className="text-sm text-slate-500">{order.customer.email}</p>
                  <p className="text-sm text-slate-500">{order.customer.address}, {order.customer.city}, {order.customer.state} - {order.customer.pincode}</p>
                </div>
                <div className="text-right">
                  <p className="font-black">{formatCurrency(order.total)}</p>
                  <p className="text-sm text-slate-500">{order.paymentMethod} - {order.paymentStatus}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-2 rounded-md bg-slate-50 p-3 text-sm dark:bg-slate-900">
                {order.items.map((item) => (
                  <div key={`${order.id}-${item.id}`} className="flex justify-between gap-3">
                    <span>{item.name} ({item.sku}) x {item.quantity}</span>
                    <strong>{formatCurrency(item.discountPrice * item.quantity)}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-[260px_1fr]">
                <input
                  className="input"
                  placeholder="Payment reference / UTR"
                  value={paymentReferences[order.id] ?? order.paymentReference ?? ""}
                  onChange={(event) => setPaymentReferences((current) => ({ ...current, [order.id]: event.target.value }))}
                />
                <div className="flex flex-wrap gap-2">
                  {adminOrderStatuses.map((status) => (
                    <button key={status} onClick={() => updateStatus(order, status)} className={order.status === status ? "btn-primary py-2" : "btn-secondary py-2"}>
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {order.timeline?.length > 0 && (
                <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <h3 className="font-black">Timeline</h3>
                  <div className="mt-3 grid gap-2">
                    {order.timeline.slice().reverse().map((event, index) => (
                      <div key={`${event.createdAt}-${index}`} className="rounded-md border border-slate-200 p-3 text-sm dark:border-slate-700">
                        <strong>{event.status}</strong>
                        <p className="text-slate-500">{event.note}</p>
                        <p className="text-xs text-slate-400">{new Date(event.createdAt).toLocaleString("en-IN")}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          {!filteredOrders.length && <div className="panel p-8 text-center">No orders match the current search or filter.</div>}
        </section>
      )}

      {tab === "products" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
          <form onSubmit={saveProduct} className="panel grid h-max gap-3 p-5">
            <h2 className="flex items-center gap-2 text-xl font-black"><PackagePlus /> Add / Edit Product</h2>
            <input className="input" placeholder="Product Name" value={product.name} onChange={(event) => setProduct({ ...product, name: event.target.value })} required />
            <textarea className="input" placeholder="Description" value={product.description} onChange={(event) => setProduct({ ...product, description: event.target.value })} required />
            <input className="input" placeholder="SKU Number" value={product.sku} onChange={(event) => setProduct({ ...product, sku: event.target.value })} required />
            <select className="input" value={product.category} onChange={(event) => setProduct({ ...product, category: event.target.value })}>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input" type="number" placeholder="Price" value={product.price || ""} onChange={(event) => setProduct({ ...product, price: Number(event.target.value) })} required />
              <input className="input" type="number" placeholder="Discount Price" value={product.discountPrice || ""} onChange={(event) => setProduct({ ...product, discountPrice: Number(event.target.value) })} required />
              <input className="input" type="number" placeholder="Stock Quantity" value={product.stock || ""} onChange={(event) => setProduct({ ...product, stock: Number(event.target.value) })} required />
              <select className="input" value={product.status} onChange={(event) => setProduct({ ...product, status: event.target.value as Product["status"] })}>
                <option>Active</option><option>Draft</option><option>Out of Stock</option>
              </select>
            </div>
            <textarea className="input" placeholder="Product Image URLs, one per line" value={product.images.join("\n")} onChange={(event) => setProduct({ ...product, images: event.target.value.split("\n") })} required />
            <input className="input" type="file" multiple accept="image/*" onChange={(event) => uploadImages(event.target.files)} />
            <div className="grid gap-2 text-sm font-semibold">
              <label><input type="checkbox" checked={product.featured} onChange={(event) => setProduct({ ...product, featured: event.target.checked })} /> Featured</label>
              <label><input type="checkbox" checked={product.bestSeller} onChange={(event) => setProduct({ ...product, bestSeller: event.target.checked })} /> Best Seller</label>
              <label><input type="checkbox" checked={product.newArrival} onChange={(event) => setProduct({ ...product, newArrival: event.target.checked })} /> New Arrival</label>
            </div>
            <button className="btn-primary">Save Product</button>
          </form>
          <div className="grid gap-3">
            {adminProducts.map((item) => (
              <div key={item.id} className="panel flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <h3 className="font-black">{item.name}</h3>
                  <p className="text-sm text-slate-500">{item.sku} - Stock {item.stock} - {formatCurrency(item.discountPrice)}</p>
                  {item.stock <= 5 && <p className="mt-1 text-sm font-bold text-coral">Low stock</p>}
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary py-2" onClick={() => setProduct(item)}>Edit</button>
                  <button className="btn-secondary py-2 text-coral" onClick={() => deleteProduct(item.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === "customers" && (
        <section className="mt-6 grid gap-3">
          {(data?.customers || []).map((customer) => {
            const history = (data?.orders || []).filter((order) => order.customer.email === customer.email || order.customer.mobile === customer.mobile);
            return (
              <div key={customer.id} className="panel p-4">
                <h3 className="font-black">{customer.fullName || customer.id}</h3>
                <p className="text-sm text-slate-500">{customer.email} - {customer.mobile}</p>
                <p className="mt-2 text-sm font-bold">Orders: {history.length} - Spend: {formatCurrency(history.reduce((sum, order) => sum + order.total, 0))}</p>
              </div>
            );
          })}
          {!data?.customers?.length && <div className="panel p-8 text-center">No live customers yet.</div>}
        </section>
      )}

      {tab === "categories" && (
        <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => <div key={category} className="panel p-5 font-black">{category}</div>)}
        </section>
      )}
    </div>
  );
}
