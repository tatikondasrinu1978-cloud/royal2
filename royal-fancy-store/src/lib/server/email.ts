import "server-only";
import nodemailer from "nodemailer";
import { format } from "date-fns";
import { Order } from "../types";
import { formatCurrency } from "../utils";
import { store } from "../constants";

function transport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });
}

export async function sendAdminOrderEmail(order: Order) {
  const mailer = transport();
  if (!mailer) return { sent: false, reason: "SMTP is not configured" };
  const products = order.items
    .map((item) => `${item.name} (${item.sku}) - Qty ${item.quantity} - ${formatCurrency(item.discountPrice * item.quantity)}`)
    .join("<br />");

  await mailer.sendMail({
    from: `"${store.name}" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL || store.orderNotificationEmail,
    subject: "New Order Received - Royal Fancy Store",
    html: `
      <h2>New Order Received - Royal Fancy Store</h2>
      <p><strong>Order ID:</strong> ${order.id}</p>
      <p><strong>Customer Name:</strong> ${order.customer.fullName}</p>
      <p><strong>Phone Number:</strong> ${order.customer.mobile}</p>
      <p><strong>Email:</strong> ${order.customer.email}</p>
      <p><strong>Address:</strong> ${order.customer.address}, ${order.customer.city}, ${order.customer.state} - ${order.customer.pincode}</p>
      <p><strong>Ordered Products:</strong><br />${products}</p>
      <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
      <p><strong>Payment Status:</strong> ${order.paymentStatus}</p>
      <p><strong>Order Status:</strong> ${order.status}</p>
      <p><strong>Total:</strong> ${formatCurrency(order.total)}</p>
      <p><strong>Date and Time:</strong> ${format(new Date(order.createdAt), "dd MMM yyyy, hh:mm a")}</p>
    `
  });
  return { sent: true };
}

export async function sendCustomerStatusEmail(order: Order) {
  const mailer = transport();
  if (!mailer) return { sent: false, reason: "SMTP is not configured" };
  await mailer.sendMail({
    from: `"${store.name}" <${process.env.SMTP_USER}>`,
    to: order.customer.email,
    subject: `Your ${store.name} order is ${order.status}`,
    html: `
      <h2>Order Update</h2>
      <p>Hello ${order.customer.fullName},</p>
      <p>Your order <strong>${order.id}</strong> is now <strong>${order.status}</strong>.</p>
      <p>Payment status: <strong>${order.paymentStatus}</strong></p>
      <p>Total: <strong>${formatCurrency(order.total)}</strong></p>
      <p>For help, contact ${store.phone}.</p>
    `
  });
  return { sent: true };
}
