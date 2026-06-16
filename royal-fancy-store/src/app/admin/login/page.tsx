"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: form.get("username"), password: form.get("password") })
    });
    setLoading(false);
    if (!response.ok) {
      toast.error("Invalid admin credentials");
      return;
    }
    router.push("/admin");
    router.refresh();
  }
  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-8">
      <form onSubmit={login} className="panel w-full max-w-md p-6">
        <h1 className="text-2xl font-black">Admin Login</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Use the owner credentials to manage products, orders, customers, and inventory.</p>
        <div className="mt-5 grid gap-3">
          <input name="username" required className="input" placeholder="Username" defaultValue="admin" />
          <input name="password" required type="password" className="input" placeholder="Password" />
          <button className="btn-primary" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
        </div>
      </form>
    </div>
  );
}
