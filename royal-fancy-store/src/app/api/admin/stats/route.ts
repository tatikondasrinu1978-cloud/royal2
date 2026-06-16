import { NextResponse } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { products } from "@/lib/sample-data";
import { isAdminAuthenticated } from "@/lib/server/auth";
import { Order } from "@/lib/types";

export async function GET() {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = getAdminDb();
  if (!db) {
    return NextResponse.json({
      stats: {
        totalOrders: 0,
        totalRevenue: 0,
        totalCustomers: 0,
        totalProducts: products.length,
        pendingPaymentOrders: 0,
        verificationPendingOrders: 0,
        paidOrders: 0,
        processingOrders: 0,
        shippedOrders: 0,
        deliveredOrders: 0,
        cancelledOrders: 0,
        lowStockProducts: 0
      },
      orders: [],
      customers: [],
      firebaseConfigured: false
    });
  }
  const [ordersSnap, customersSnap, productsSnap] = await Promise.all([
    db.collection("orders").orderBy("createdAt", "desc").limit(100).get(),
    db.collection("users").limit(100).get(),
    db.collection("products").limit(500).get()
  ]);
  const orders = ordersSnap.docs.map((doc) => doc.data() as Order);
  const stats = {
    totalOrders: orders.length,
    totalRevenue: orders.filter((order) => order.paymentStatus === "Paid").reduce((sum, order) => sum + order.total, 0),
    totalCustomers: customersSnap.size,
    totalProducts: productsSnap.size || products.length,
    pendingPaymentOrders: orders.filter((order) => order.status === "Pending Payment").length,
    verificationPendingOrders: orders.filter((order) => order.status === "Verification Pending").length,
    paidOrders: orders.filter((order) => order.status === "Paid").length,
    processingOrders: orders.filter((order) => order.status === "Processing").length,
    shippedOrders: orders.filter((order) => order.status === "Shipped").length,
    deliveredOrders: orders.filter((order) => order.status === "Delivered").length,
    cancelledOrders: orders.filter((order) => order.status === "Cancelled").length,
    lowStockProducts: productsSnap.docs.filter((doc) => Number(doc.data().stock || 0) <= 5).length
  };
  return NextResponse.json({ stats, orders, customers: customersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })), firebaseConfigured: true });
}
