import Link from "next/link";

export default function OrderSuccessPage({ searchParams }: { searchParams: { orderId?: string } }) {
  return (
    <div className="container-page flex min-h-[60vh] items-center justify-center py-10">
      <div className="panel max-w-xl p-8 text-center">
        <h1 className="text-3xl font-black text-royal-700">Payment Verification Pending</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          Your order has been stored securely as Pending Payment. Returning from PhonePe, Google Pay, Paytm, or any UPI app does not confirm payment automatically. Royal Fancy Store will verify the payment and update your order status.
        </p>
        <p className="mt-4 font-black">Order ID: {searchParams.orderId}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href={`/tracking?orderId=${searchParams.orderId || ""}`} className="btn-primary">Track Order</Link>
          <Link href="/products" className="btn-secondary">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
