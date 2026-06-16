import { NextResponse } from "next/server";
import { getRazorpay } from "@/lib/server/razorpay";

export async function POST(request: Request) {
  const razorpay = getRazorpay();
  if (!razorpay) return NextResponse.json({ error: "Razorpay is not configured" }, { status: 503 });
  const { amount, receipt } = await request.json();
  const order = await razorpay.orders.create({
    amount: Math.round(Number(amount) * 100),
    currency: "INR",
    receipt: receipt || `rfs-${Date.now()}`
  });
  return NextResponse.json({ order });
}
