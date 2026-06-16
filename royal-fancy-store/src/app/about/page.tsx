import { store } from "@/lib/constants";

export default function AboutPage() {
  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-black">About Us</h1>
      <div className="panel mt-6 max-w-3xl p-6 text-slate-700 dark:text-slate-300">
        <p>{store.name} is a Chirala-based fancy and lifestyle store offering jewellery, cosmetics, accessories, bags, gift articles, and kids fancy products through a modern online shopping experience.</p>
        <p className="mt-4">We support UPI, QR payments, cash on delivery, WhatsApp order confirmation, and email notifications for a reliable customer experience.</p>
      </div>
    </div>
  );
}
