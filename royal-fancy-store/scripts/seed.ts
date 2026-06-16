import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { categories, products, reviews } from "../src/lib/sample-data";

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId || !clientEmail || !privateKey) {
  throw new Error("Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY before running the seed script.");
}

initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });

async function main() {
  const db = getFirestore();
  await Promise.all(categories.map((name) => db.collection("categories").doc(name.toLowerCase().replaceAll(" ", "-")).set({ name, status: "Active" })));
  await Promise.all(products.map((product) => db.collection("products").doc(product.id).set(product)));
  await Promise.all(reviews.map((review) => db.collection("reviews").doc(review.id).set(review)));
  await Promise.all(["users", "orders", "payments", "wishlist", "cart"].map((name) => db.collection("_schema").doc(name).set({ collection: name, createdAt: new Date().toISOString() })));
  console.log(`Seeded ${products.length} products, ${categories.length} categories, and ${reviews.length} reviews.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
