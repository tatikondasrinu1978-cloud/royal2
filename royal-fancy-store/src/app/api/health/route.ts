import { NextResponse } from "next/server";
import { adminConfigured } from "@/lib/firebase/admin";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "royal-fancy-store",
    firebaseAdminConfigured: adminConfigured,
    checkedAt: new Date().toISOString()
  });
}
