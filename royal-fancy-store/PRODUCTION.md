# Production Deployment

Use this checklist to launch Royal Fancy Store safely.

## Required Secrets

Create `.env.local` or configure the same variables in your hosting provider using `.env.production.example`.

Do not commit real values for:

- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`
- `SMTP_PASS`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`
- `RAZORPAY_KEY_SECRET`

## Firebase

The app is configured for project `royal-fancy-store-4137d`.

1. Create a Firebase service account key in Firebase Console.
2. Add the service account email and private key to production environment variables.
3. Deploy Firestore and Storage rules:

   ```bash
   firebase deploy --only firestore:rules,firestore:indexes,storage
   ```

4. Seed catalog data if needed:

   ```bash
   npm run seed
   ```

5. Assign admin role claims for Firebase console operators:

   ```bash
   npm run admin:role -- admin@example.com owner
   ```

## Payment Policy

Orders are never marked paid automatically. UPI app return does not update payment status.

Every order starts as:

- `status: Pending Payment`
- `paymentStatus: Pending Payment`
- `paymentVerification: Unverified`

Only the protected admin dashboard can move orders through:

`Pending Payment -> Verification Pending -> Paid -> Processing -> Shipped -> Delivered`

Inventory is deducted only once an admin marks the order `Paid`.

## Deploy To Vercel

Recommended for this Next.js app:

```bash
npm install
npm run production:check
vercel --prod
```

Add every `.env.production.example` value in Vercel Project Settings before deploying.

## Deploy To Firebase Hosting

Firebase Hosting alone does not run Next.js server routes unless you use Firebase App Hosting or a server adapter. For this project, prefer Vercel or Firebase App Hosting.

Still deploy rules with:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage
```

## Go-Live Test

1. Create a test order with UPI.
2. Return from the UPI app without paying.
3. Confirm Firestore still shows `Pending Payment`.
4. Confirm the admin email reaches `jitendrasrinivas2010@gmail.com`.
5. In `/admin`, enter a payment reference and mark the order `Paid`.
6. Confirm the customer tracking page changes only after admin action.
