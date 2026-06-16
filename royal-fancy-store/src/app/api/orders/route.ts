import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { sendAdminOrderEmail } from "@/lib/server/email";
import { store } from "@/lib/constants";
import { Order } from "@/lib/types";
import { buildWhatsAppOrderMessage, calculateTotals, createOrderId } from "@/lib/utils";
import { createOrderSchema } from "@/lib/validation/order";

export async function POST(request: Request) {
  try {
    const parsed = createOrderSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid order details" }, { status: 400 });
    }
    const body = parsed.data;
    const totals = calculateTotals(body.items, body.couponCode);
    const now = new Date().toISOString();
    const order: Order = {
      id: createOrderId(),
      customer: body.customer,
      items: body.items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      couponCode: body.couponCode,
      paymentMethod: body.paymentMethod,
      paymentStatus: "Pending Payment",
      paymentVerification: "Unverified",
      status: "Pending Payment",
      timeline: [
        {
          status: "Pending Payment",
          note: "Order created. Payment is awaiting administrator verification.",
          actor: "system",
          createdAt: now
        }
      ],
      createdAt: now,
      updatedAt: now
    };

    const db = getAdminDb();
    if (db) {
      await db.runTransaction(async (transaction) => {
        const orderRef = db.collection("orders").doc(order.id);
        const customerRef = db.collection("users").doc(order.customer.email);
        const paymentRef = db.collection("payments").doc(order.id);
        transaction.set(orderRef, order);
        transaction.set(
          customerRef,
          {
            fullName: order.customer.fullName,
            email: order.customer.email,
            mobile: order.customer.mobile,
            address: order.customer,
            lastOrderId: order.id,
            updatedAt: now
          },
          { merge: true }
        );
        transaction.set(paymentRef, {
          orderId: order.id,
          method: order.paymentMethod,
          status: "Pending Payment",
          verification: "Unverified",
          amount: order.total,
          createdAt: now,
          updatedAt: now
        });
      });
    }

    const email = await sendAdminOrderEmail(order);
    const whatsappText = buildWhatsAppOrderMessage(order);
    const number = process.env.STORE_WHATSAPP_NUMBER || store.whatsapp;
    const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(whatsappText)}`;
    return NextResponse.json({ order, email, whatsappUrl });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Order failed" }, { status: 500 });
  }
}
