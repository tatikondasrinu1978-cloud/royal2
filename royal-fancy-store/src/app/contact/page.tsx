import { store } from "@/lib/constants";

export default function ContactPage() {
  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-black">Contact</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-xl font-black">{store.name}</h2>
          <p className="mt-3">{store.address}</p>
          <p className="mt-3 font-bold">{store.phone}</p>
          <p>{store.email}</p>
        </div>
        <form className="panel grid gap-3 p-6">
          <input className="input" placeholder="Name" />
          <input className="input" placeholder="Email" />
          <textarea className="input" rows={5} placeholder="Message" />
          <a className="btn-primary" href={`https://wa.me/${store.whatsapp}`}>Send On WhatsApp</a>
        </form>
      </div>
    </div>
  );
}
