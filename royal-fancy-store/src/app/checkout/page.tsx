"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { PriceBreakdown } from "@/components/price-breakdown";
import { paymentMethods } from "@/lib/constants";
import { useCart } from "@/lib/store/cart";
import { PaymentMethod } from "@/lib/types";
import { calculateTotals } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, couponCode, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [qr, setQr] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const totals = calculateTotals(items, couponCode);
  const activeItems = items.filter((item) => !item.savedForLater);

  async function loadQr() {
    const response = await fetch(`/api/payments/upi-qr?amount=${totals.total}`);
    const data = await response.json();
    if (response.ok) setQr(data.dataUrl);
    else toast.error(data.error || "QR code is not configured");
  }

  async function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeItems.length) {
      toast.error("Your cart is empty");
      return;
    }
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      customer: {
        fullName: String(form.get("fullName")),
        mobile: String(form.get("mobile")).replace(/\s/g, ""),
        email: String(form.get("email")),
        address: String(form.get("address")),
        city: String(form.get("city")),
        state: String(form.get("state")),
        pincode: String(form.get("pincode"))
      },
      items: activeItems,
      couponCode,
      paymentMethod,
      totals
    };
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      toast.error(data.error || "Order could not be placed");
      return;
    }
    clearCart();
    window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
    router.push(`/order-success?orderId=${data.order.id}`);
  }

  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-black">Checkout</h1>
      <form onSubmit={placeOrder} className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          <section className="panel p-5">
            <h2 className="text-xl font-black">Delivery Details</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <input name="fullName" required className="input" placeholder="Full Name" />
              <input name="mobile" required className="input" placeholder="Mobile Number" />
              <input name="email" required type="email" className="input" placeholder="Email Address" />
              <input name="city" required className="input" placeholder="City" />
              <input name="state" required className="input" placeholder="State" defaultValue="Andhra Pradesh" />
              <input name="pincode" required className="input" placeholder="Pincode" />
              <textarea name="address" required className="input md:col-span-2" rows={4} placeholder="Delivery Address" />
            </div>
          </section>
          <section className="panel p-5">
            <h2 className="text-xl font-black">Payment Options</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {paymentMethods.map((method) => (
                <label key={method} className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 p-4 font-bold dark:border-slate-700">
                  <input type="radio" checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} />
                  {method}
                </label>
              ))}
            </div>
            {paymentMethod !== "Cash On Delivery" && (
              <div className="mt-4 rounded-md bg-royal-50 p-4 text-sm dark:bg-slate-900">
                After paying in PhonePe, Google Pay, Paytm, or any UPI app, your order will remain in Pending Payment until an authorized admin verifies the transaction. Returning from a UPI app will not mark the order paid.
                {paymentMethod === "QR Code" && (
                  <div className="mt-4">
                    <button type="button" className="btn-secondary" onClick={loadQr}>Generate QR Code</button>
                    {qr && <img src={qr} alt="UPI QR Code" className="mt-4 h-48 w-48 rounded-md bg-white p-2" />}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
        <aside className="grid h-max gap-4">
          <PriceBreakdown items={items} couponCode={couponCode} />
          <div className="panel p-4 text-sm text-slate-600 dark:text-slate-300">
            Orders are created securely as Pending Payment. Payment approval is completed only by Royal Fancy Store admins after verification.
          </div>
          <button disabled={loading} className="btn-primary w-full" type="submit">{loading ? "Creating Pending Order..." : "Create Pending Order"}</button>
        </aside>
      </form>
    </div>
  );
}
