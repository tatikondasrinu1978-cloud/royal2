import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase/admin";
import { sendCustomerStatusEmail } from "@/lib/server/email";
import { isAdminAuthenticated } from "@/lib/server/auth";
import { Order, OrderStatus, PaymentStatus } from "@/lib/types";
import { isForwardLifecycleMove, isKnownOrderStatus } from "@/lib/security/order-lifecycle";

function paymentForStatus(status: OrderStatus): PaymentStatus | null {
  if (status === "Pending Payment") return "Pending Payment";
  if (status === "Verification Pending") return "Verification Pending";
  if (status === "Paid" || status === "Processing" || status === "Shipped" || status === "Delivered") return "Paid";
  if (status === "Payment Failed") return "Failed";
  if (status === "Refunded") return "Refunded";
  return null;
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { status, note, paymentReference } = (await request.json()) as { status: OrderStatus; note?: string; paymentReference?: string };
  if (!isKnownOrderStatus(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const db = getAdminDb();
  if (!db) return NextResponse.json({ error: "Firebase Admin is not configured" }, { status: 503 });
  const ref = db.collection("orders").doc(params.id);
  const snap = await ref.get();
  if (!snap.exists) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  const current = snap.data() as Order;
  if (!isForwardLifecycleMove(current.status, status)) {
    return NextResponse.json({ error: `Cannot move order backward from ${current.status} to ${status}` }, { status: 400 });
  }
  const now = new Date().toISOString();
  const paymentStatus = paymentForStatus(status);
  const paymentVerification =
    status === "Paid" || status === "Processing" || status === "Shipped" || status === "Delivered"
      ? "Verified"
      : status === "Verification Pending"
        ? "Under Review"
        : status === "Payment Failed"
          ? "Rejected"
          : current.paymentVerification;

  await db.runTransaction(async (transaction) => {
    transaction.set(
      ref,
      {
        status,
        ...(paymentStatus ? { paymentStatus } : {}),
        paymentVerification,
        ...(paymentReference ? { paymentReference } : {}),
        updatedAt: now,
        timeline: FieldValue.arrayUnion({
          status,
          note: note || `Admin changed order status to ${status}.`,
          actor: "admin",
          createdAt: now
        })
      },
      { merge: true }
    );
    transaction.set(
      db.collection("payments").doc(params.id),
      {
        orderId: params.id,
        status: paymentStatus || current.paymentStatus,
        verification: paymentVerification,
        reference: paymentReference || current.paymentReference || "",
        amount: current.total,
        method: current.paymentMethod,
        updatedAt: now
      },
      { merge: true }
    );
    if ((status === "Paid" || status === "Processing") && !current.inventoryCommitted) {
      current.items.forEach((item) => {
        const productRef = db.collection("products").doc(item.id);
        transaction.set(
          productRef,
          {
            stock: Math.max(item.stock - item.quantity, 0),
            updatedAt: now
          },
          { merge: true }
        );
      });
      transaction.set(ref, { inventoryCommitted: true }, { merge: true });
    }
  });
  const updated = await ref.get();
  const order = updated.data() as Order;
  const email = await sendCustomerStatusEmail(order);
  const whatsappUrl = `https://wa.me/91${order.customer.mobile.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(`Royal Fancy Store order update\n\nOrder ID: ${order.id}\nStatus: ${order.status}`)}`;
  return NextResponse.json({ order, email, whatsappUrl });
}
