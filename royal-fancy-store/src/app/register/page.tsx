"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { auth, db } from "@/lib/firebase/client";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth || !db) {
      toast.error("Firebase is not configured yet");
      return;
    }
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const fullName = String(form.get("fullName"));
    const email = String(form.get("email"));
    const credential = await createUserWithEmailAndPassword(auth, email, String(form.get("password"))).catch((error) => {
      toast.error(error.message);
      return null;
    });
    if (credential) {
      await updateProfile(credential.user, { displayName: fullName });
      await setDoc(doc(db, "users", credential.user.uid), {
        fullName,
        email,
        mobile: String(form.get("mobile")),
        address: String(form.get("address")),
        createdAt: new Date().toISOString()
      });
      toast.success("Account created successfully");
    }
    setLoading(false);
  }
  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-8">
      <form onSubmit={submit} className="panel w-full max-w-lg p-6">
        <h1 className="text-2xl font-black">User Registration</h1>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <input name="fullName" required className="input" placeholder="Full Name" />
          <input name="mobile" required className="input" placeholder="Mobile Number" />
          <input name="email" type="email" required className="input" placeholder="Email Address" />
          <input name="password" type="password" required className="input" placeholder="Password" />
          <textarea name="address" className="input md:col-span-2" rows={3} placeholder="Address" />
          <button className="btn-primary md:col-span-2" disabled={loading}>{loading ? "Creating..." : "Create Account"}</button>
        </div>
        <Link href="/login" className="mt-4 inline-block text-sm font-bold text-royal-700">Already have an account?</Link>
      </form>
    </div>
  );
}
