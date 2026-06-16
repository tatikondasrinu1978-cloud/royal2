import { CartItem } from "./types";

export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function createOrderId() {
  const date = new Date();
  const stamp = date.toISOString().slice(0, 10).replaceAll("-", "");
  return `RFS-${stamp}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

export function calculateTotals(items: CartItem[], couponCode?: string) {
  const active = items.filter((item) => !item.savedForLater);
  const subtotal = active.reduce((sum, item) => sum + item.discountPrice * item.quantity, 0);
  const coupon = couponCode?.trim().toUpperCase();
  const discount = coupon === "ROYAL10" ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = subtotal > 999 || subtotal === 0 ? 0 : 49;
  const total = Math.max(subtotal - discount + deliveryFee, 0);
  return { subtotal, discount, deliveryFee, total };
}

export function buildWhatsAppOrderMessage(order: {
  id: string;
  customer: { fullName: string; mobile: string; email: string; address: string; city: string; state: string; pincode: string };
  items: CartItem[];
  total: number;
  paymentMethod: string;
  paymentStatus: string;
}) {
  const productList = order.items
    .filter((item) => !item.savedForLater)
    .map((item) => `${item.name} (${item.sku}) x ${item.quantity} - ${formatCurrency(item.discountPrice * item.quantity)}`)
    .join("\n");
  const fullAddress = `${order.customer.address}, ${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}`;

  return `NEW ORDER RECEIVED

Order ID: ${order.id}

Customer Name:
${order.customer.fullName}

Phone:
${order.customer.mobile}

Email:
${order.customer.email}

Address:
${fullAddress}

Products:
${productList}

Quantity:
${order.items.reduce((sum, item) => sum + item.quantity, 0)}

Total Amount:
${formatCurrency(order.total)}

Payment Method:
${order.paymentMethod}

Payment Status:
${order.paymentStatus}`;
}
