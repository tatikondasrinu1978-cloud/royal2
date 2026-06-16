export default function PrivacyPolicyPage() {
  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-black">Privacy Policy</h1>
      <div className="panel mt-6 grid gap-4 p-6 text-sm text-slate-700 dark:text-slate-300">
        <p>Royal Fancy Store collects customer details only to process orders, payments, delivery, support, and order notifications.</p>
        <p>Customer records are stored in Firebase collections including users, orders, payments, reviews, wishlist, and cart where configured.</p>
        <p>Payment information is processed by Razorpay. We do not store card or UPI credentials on our servers.</p>
      </div>
    </div>
  );
}
