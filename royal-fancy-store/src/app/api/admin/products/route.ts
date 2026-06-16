import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { isAdminAuthenticated } from "@/lib/server/auth";
import { Product } from "@/lib/types";
import { products } from "@/lib/sample-data";

export async function GET() {
  const db = getAdminDb();
  if (!db) return NextResponse.json({ products, firebaseConfigured: false });
  const snap = await db.collection("products").orderBy("createdAt", "desc").get();
  return NextResponse.json({ products: snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })), firebaseConfigured: true });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = getAdminDb();
  if (!db) return NextResponse.json({ error: "Firebase Admin is not configured" }, { status: 503 });
  const product = (await request.json()) as Product;
  await db.collection("products").doc(product.id).set({ ...product, updatedAt: new Date().toISOString() }, { merge: true });
  return NextResponse.json({ product });
}
