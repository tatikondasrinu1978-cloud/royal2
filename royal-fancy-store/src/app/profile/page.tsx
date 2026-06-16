import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="container-page py-8">
      <h1 className="text-3xl font-black">User Profile</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="panel p-6">
          <h2 className="text-xl font-black">Account</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Firebase Authentication powers customer login, registration, password reset, and profile records.</p>
          <div className="mt-4 flex gap-3">
            <Link href="/login" className="btn-primary">Login</Link>
            <Link href="/register" className="btn-secondary">Register</Link>
          </div>
        </div>
        <div className="panel p-6 lg:col-span-2">
          <h2 className="text-xl font-black">Order History</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Customers can track orders using the order ID received after checkout.</p>
          <Link href="/tracking" className="btn-secondary mt-4">Track Order</Link>
        </div>
      </div>
    </div>
  );
}
