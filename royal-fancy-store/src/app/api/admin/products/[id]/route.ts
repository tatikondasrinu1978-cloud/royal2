import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { isAdminAuthenticated } from "@/lib/server/auth";

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = getAdminDb();
  if (!db) return NextResponse.json({ error: "Firebase Admin is not configured" }, { status: 503 });
  await db.collection("products").doc(params.id).delete();
  return NextResponse.json({ ok: true });
}
