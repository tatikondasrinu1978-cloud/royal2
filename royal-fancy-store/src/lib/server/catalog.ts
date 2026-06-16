import "server-only";
import { getAdminDb } from "@/lib/firebase/admin";
import { products as sampleProducts, categories as sampleCategories, reviews as sampleReviews } from "@/lib/sample-data";
import { Product, Review } from "@/lib/types";

export async function getCatalogProducts(): Promise<Product[]> {
  const db = getAdminDb();
  if (!db) return sampleProducts;
  const snap = await db.collection("products").orderBy("createdAt", "desc").get();
  const products = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Product);
  return products.length ? products : sampleProducts;
}

export async function getCatalogCategories(): Promise<string[]> {
  const db = getAdminDb();
  if (!db) return sampleCategories;
  const snap = await db.collection("categories").get();
  const categories = snap.docs.map((doc) => String(doc.data().name || doc.id));
  return categories.length ? categories : sampleCategories;
}

export async function getProductReviews(productId: string): Promise<Review[]> {
  const db = getAdminDb();
  if (!db) return sampleReviews.filter((review) => review.productId === productId);
  const snap = await db.collection("reviews").where("productId", "==", productId).get();
  return snap.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }) as Review)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}
