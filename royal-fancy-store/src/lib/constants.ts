export const store = {
  name: "Royal Fancy Store",
  phone: "+91 9290042172",
  whatsapp: "919290042172",
  email: "tatikondasatyasai2008@gmail.com",
  orderNotificationEmail: "jitendrasrinivas2010@gmail.com",
  address: "Vykuntapuram, Sri Ram Nagar, Chirala, Andhra Pradesh, India",
  city: "Chirala",
  state: "Andhra Pradesh"
};

export const orderStatuses = [
  "Pending Payment",
  "Verification Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered"
] as const;

export const terminalOrderStatuses = ["Cancelled", "Payment Failed", "Refunded"] as const;
export const adminOrderStatuses = [...orderStatuses, ...terminalOrderStatuses] as const;
export const paymentStatuses = ["Pending Payment", "Verification Pending", "Paid", "Failed", "Refunded"] as const;
export const paymentMethods = ["UPI", "QR Code", "Cash On Delivery"] as const;
