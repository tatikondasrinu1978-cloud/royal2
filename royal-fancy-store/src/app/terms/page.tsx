export default function TermsPage() {
  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-black">Terms & Conditions</h1>
      <div className="panel mt-6 grid gap-4 p-6 text-sm text-slate-700 dark:text-slate-300">
        <p>Orders are confirmed after customer details, product availability, and payment method are verified.</p>
        <p>Cash on delivery may be accepted based on delivery location and order value. UPI and QR payments must be completed before dispatch where prepaid payment is selected.</p>
        <p>Royal Fancy Store may cancel orders for unavailable stock, incorrect customer details, failed payments, or suspected misuse.</p>
      </div>
    </div>
  );
}
