import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const db = getAdminDb();
  if (!db) return NextResponse.json({ error: "Firebase Admin is not configured. Order tracking is available after Firebase setup." }, { status: 503 });
  const snap = await db.collection("orders").doc(params.id).get();
  if (!snap.exists) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  const order = snap.data() as any;
  const { searchParams } = new URL(request.url);
  const verifier = (searchParams.get("mobile") || searchParams.get("email") || "").trim().toLowerCase();
  const mobile = String(order.customer?.mobile || "").replace(/\D/g, "").slice(-10);
  const email = String(order.customer?.email || "").toLowerCase();
  const verifierMobile = verifier.replace(/\D/g, "").slice(-10);
  if (!verifier || (verifier !== email && verifierMobile !== mobile)) {
    return NextResponse.json({ error: "Enter the mobile number or email used for this order." }, { status: 403 });
  }
  return NextResponse.json({ order });
}
