# Royal Fancy Store

Production-ready Next.js e-commerce website for Royal Fancy Store, Vykuntapuram, Sri Ram Nagar, Chirala, Andhra Pradesh.

## Included

- Customer storefront: home, categories, product listing, product details, cart, checkout, order success, tracking, wishlist, profile, login, registration, forgot password, order history, contact, about, privacy policy, and terms.
- Admin dashboard at `/admin` with the provided credentials, metrics, product management, inventory updates, order management, customer view, and categories.
- Firebase Authentication, Firestore collections, Firebase Storage-ready product images, Nodemailer email notifications, WhatsApp order messages, Razorpay UPI order creation, COD, QR/UPI payment mode support, protected admin APIs, Firestore/Storage rules, SEO metadata, dark mode, and responsive UI.
- Secure payment lifecycle: `Pending Payment -> Verification Pending -> Paid -> Processing -> Shipped -> Delivered`.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in real Firebase, SMTP, Razorpay, session secret, and UPI values.

3. Seed initial catalog data into Firestore:

   ```bash
   npm run seed
   ```

4. Run locally:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

For production release steps, use [PRODUCTION.md](./PRODUCTION.md).

6. Deploy rules:

   ```bash
   firebase deploy --only firestore:rules,storage
   ```

7. Assign Firebase admin roles for operators who should manage products, payments, and orders:

   ```bash
   npm run admin:role -- owner@example.com owner
   ```

## Admin

- URL: `/admin`
- Username: `admin`
- Password: `RoyalFancyStore@2026`

For production, keep the same values in environment variables only if that password remains acceptable. Set `ADMIN_SESSION_SECRET` to a long random value. Firestore and Storage rules also support Firebase custom claims: `owner` and `admin`.

## Payment Safety

Checkout never marks an order as paid. Every new order is written to Firestore as `Pending Payment` with `paymentStatus: Pending Payment` and `paymentVerification: Unverified`.

Returning from PhonePe, Google Pay, Paytm, or another UPI app does not update payment status. Only authenticated admin APIs can move payment to `Verification Pending`, `Paid`, `Payment Failed`, or `Refunded`. Inventory is deducted only once the admin verifies payment as `Paid`.

## Firebase Collections

The app reads/writes the required collections:

- `users`
- `products`
- `categories`
- `orders`
- `payments`
- `reviews`
- `wishlist`
- `cart`

Product images are uploaded through the admin dashboard to Firebase Storage under `product-images`, and the admin form also accepts multiple image URLs for externally hosted catalog media.

## Notifications

Checkout creates the exact WhatsApp order message and opens it to `9290042172`. It also sends the full admin order email to `jitendrasrinivas2010@gmail.com` with subject `New Order Received - Royal Fancy Store` when SMTP is configured. Admin order status changes send a customer email and open a WhatsApp notification to the customer.
