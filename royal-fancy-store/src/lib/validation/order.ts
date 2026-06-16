import { z } from "zod";

const cartItemSchema = z.object({
  id: z.string().min(1).max(120),
  name: z.string().min(1).max(180),
  description: z.string().max(3000),
  images: z.array(z.string().url()).min(1).max(8),
  category: z.string().min(1).max(120),
  price: z.coerce.number().nonnegative(),
  discountPrice: z.coerce.number().nonnegative(),
  stock: z.coerce.number().int().nonnegative(),
  sku: z.string().min(1).max(80),
  rating: z.coerce.number().min(0).max(5),
  reviewsCount: z.coerce.number().int().nonnegative(),
  status: z.enum(["Active", "Draft", "Out of Stock"]),
  popularity: z.coerce.number().nonnegative(),
  featured: z.boolean(),
  bestSeller: z.boolean(),
  newArrival: z.boolean(),
  createdAt: z.string(),
  quantity: z.coerce.number().int().min(1).max(50),
  savedForLater: z.boolean().optional()
});

export const createOrderSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(2).max(120),
    mobile: z.string().trim().regex(/^[6-9]\d{9}$|^\+91[6-9]\d{9}$/, "Enter a valid Indian mobile number"),
    email: z.string().trim().email().max(180),
    address: z.string().trim().min(8).max(600),
    city: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(80),
    pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6 digit pincode")
  }),
  items: z.array(cartItemSchema).min(1).max(50),
  couponCode: z.string().trim().max(40).optional(),
  paymentMethod: z.enum(["UPI", "QR Code", "Cash On Delivery"])
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
