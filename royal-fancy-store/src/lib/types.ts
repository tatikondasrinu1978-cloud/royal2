import { adminOrderStatuses, paymentMethods, paymentStatuses } from "./constants";

export type ProductStatus = "Active" | "Draft" | "Out of Stock";
export type OrderStatus = (typeof adminOrderStatuses)[number];
export type PaymentStatus = (typeof paymentStatuses)[number];
export type PaymentMethod = (typeof paymentMethods)[number];

export type Product = {
  id: string;
  name: string;
  description: string;
  images: string[];
  category: string;
  price: number;
  discountPrice: number;
  stock: number;
  sku: string;
  rating: number;
  reviewsCount: number;
  status: ProductStatus;
  popularity: number;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  createdAt: string;
};

export type CartItem = Product & { quantity: number; savedForLater?: boolean };

export type Customer = {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

export type Order = {
  id: string;
  customer: Customer;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentVerification: "Unverified" | "Under Review" | "Verified" | "Rejected";
  paymentReference?: string;
  inventoryCommitted?: boolean;
  status: OrderStatus;
  timeline: OrderTimelineEvent[];
  createdAt: string;
  updatedAt?: string;
  razorpayOrderId?: string;
};

export type OrderTimelineEvent = {
  status: OrderStatus | PaymentStatus;
  note: string;
  actor: "customer" | "admin" | "system";
  createdAt: string;
};

export type Review = {
  id: string;
  productId: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
};
