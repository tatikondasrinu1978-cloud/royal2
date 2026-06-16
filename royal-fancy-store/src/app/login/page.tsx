"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { auth } from "@/lib/firebase/client";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth) {
      toast.error("Firebase Authentication is not configured yet");
      return;
    }
    setLoading(true);
    const form = new FormData(event.currentTarget);
    await signInWithEmailAndPassword(auth, String(form.get("email")), String(form.get("password")))
      .then(() => toast.success("Logged in successfully"))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }
  return <AuthShell title="User Login" submit={submit} loading={loading} button="Login" footer={<Link href="/forgot-password" className="font-bold text-royal-700">Forgot Password?</Link>} />;
}

function AuthShell({ title, submit, loading, button, footer }: { title: string; submit: (event: React.FormEvent<HTMLFormElement>) => void; loading: boolean; button: string; footer: React.ReactNode }) {
  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-8">
      <form onSubmit={submit} className="panel w-full max-w-md p-6">
        <h1 className="text-2xl font-black">{title}</h1>
        <div className="mt-5 grid gap-3">
          <input name="email" type="email" required className="input" placeholder="Email Address" />
          <input name="password" type="password" required className="input" placeholder="Password" />
          <button className="btn-primary" disabled={loading}>{loading ? "Please wait..." : button}</button>
        </div>
        <div className="mt-4 flex justify-between text-sm">
          {footer}
          <Link href="/register" className="font-bold text-royal-700">Create Account</Link>
        </div>
      </form>
    </div>
  );
}
