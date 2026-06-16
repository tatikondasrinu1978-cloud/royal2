"use client";

import { useState } from "react";
import { orderStatuses } from "@/lib/constants";

export default function TrackingPage({ searchParams }: { searchParams: { orderId?: string } }) {
  const [orderId, setOrderId] = useState(searchParams.orderId || "");
  const [verifier, setVerifier] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function track(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    const response = await fetch(`/api/orders/${encodeURIComponent(orderId)}?mobile=${encodeURIComponent(verifier)}&email=${encodeURIComponent(verifier)}`);
    setResult(await response.json());
    setLoading(false);
  }

  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-black">Order Tracking</h1>
      <form onSubmit={track} className="panel mt-6 grid max-w-2xl gap-3 p-4 md:grid-cols-[1fr_1fr_auto]">
        <input value={orderId} onChange={(event) => setOrderId(event.target.value)} className="input" placeholder="Enter Order ID" required />
        <input value={verifier} onChange={(event) => setVerifier(event.target.value)} className="input" placeholder="Mobile or email" required />
        <button className="btn-primary" disabled={loading}>{loading ? "Tracking..." : "Track"}</button>
      </form>
      {result?.order && (
        <div className="panel mt-6 max-w-3xl p-6">
          <h2 className="text-xl font-black">{result.order.id}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Current Status: <strong>{result.order.status}</strong></p>
          <p className="mt-1 text-sm text-slate-500">Payment Status: <strong>{result.order.paymentStatus}</strong></p>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {orderStatuses.map((status) => (
              <div key={status} className={`rounded-md border p-3 text-sm font-bold ${status === result.order.status ? "border-royal-600 bg-royal-50 text-royal-700" : "border-slate-200 dark:border-slate-700"}`}>
                {status}
              </div>
            ))}
          </div>
          {result.order.timeline?.length > 0 && (
            <div className="mt-6">
              <h3 className="font-black">Order Timeline</h3>
              <div className="mt-3 grid gap-2">
                {result.order.timeline.map((event: any, index: number) => (
                  <div key={`${event.createdAt}-${index}`} className="rounded-md border border-slate-200 p-3 text-sm dark:border-slate-700">
                    <strong>{event.status}</strong>
                    <p className="text-slate-500">{event.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {result?.error && <div className="panel mt-6 max-w-2xl p-6 text-coral">{result.error}</div>}
    </div>
  );
}
