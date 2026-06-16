import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { store } from "@/lib/constants";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const amount = Number(searchParams.get("amount") || 0);
  const upiId = process.env.NEXT_PUBLIC_STORE_UPI_ID || "UPI9290042172-2@ybl";
  if (!upiId) return NextResponse.json({ error: "Store UPI ID is not configured" }, { status: 503 });
  const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(store.name)}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent("Royal Fancy Store Order")}`;
  const dataUrl = await QRCode.toDataURL(upiUrl, { margin: 1, width: 320 });
  return NextResponse.json({ dataUrl, upiUrl });
}
