"use client";

import { useState } from "react";
import { toast } from "sonner";
import { auth } from "@/lib/firebase/client";
import { sendPasswordResetEmail } from "firebase/auth";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth) {
      toast.error("Firebase Authentication is not configured yet");
      return;
    }
    setLoading(true);
    const form = new FormData(event.currentTarget);
    await sendPasswordResetEmail(auth, String(form.get("email")))
      .then(() => toast.success("Password reset email sent"))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }
  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-8">
      <form onSubmit={submit} className="panel w-full max-w-md p-6">
        <h1 className="text-2xl font-black">Forgot Password</h1>
        <input name="email" type="email" required className="input mt-5" placeholder="Email Address" />
        <button className="btn-primary mt-4 w-full" disabled={loading}>{loading ? "Sending..." : "Send Reset Link"}</button>
      </form>
    </div>
  );
}
