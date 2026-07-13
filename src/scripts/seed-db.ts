\import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

/**
 * Seeding Script for Aurum
 * 
 * To run this script:
 * npx tsx src/scripts/seed-db.ts
 * 
 * Make sure the following environment variables are set in your execution context:
 * - FIREBASE_ADMIN_PROJECT_ID
 * - FIREBASE_ADMIN_CLIENT_EMAIL
 * - FIREBASE_ADMIN_PRIVATE_KEY
 */

import * as fs from "fs";
import * as path from "path";

// Load env variables manually from .env.local if not already in process.env
try {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (fs.existsSync(envPath)) {
    const envFile = fs.readFileSync(envPath, "utf-8");
    envFile.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const firstEq = trimmed.indexOf("=");
      if (firstEq === -1) return;
      const key = trimmed.substring(0, firstEq).trim();
      let value = trimmed.substring(firstEq + 1).trim();
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      }
      if (!process.env[key]) {
        process.env[key] = value;
      }
    });
  }
} catch (e) {
  console.log("⚠️ Could not read .env.local manually: ", e);
}

const serviceAccount = {
  projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
  clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n"),
};

if (!serviceAccount.projectId || !serviceAccount.clientEmail || !serviceAccount.privateKey) {
  console.error("❌ Error: Missing Firebase Admin environment variables.");
  console.error("Please set FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, and FIREBASE_ADMIN_PRIVATE_KEY in your .env.local.");
  process.exit(1);
}

const app = getApps().length > 0
  ? getApps()[0]
  : initializeApp({
      credential: cert(serviceAccount),
    });

const db = getFirestore(app);

// Seed Categories
const categories = [
  { id: "rings", name: "Rings", slug: "rings", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800", order: 1 },
  { id: "necklaces", name: "Necklaces", slug: "necklaces", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800", order: 2 },
  { id: "bracelets", name: "Bracelets", slug: "bracelets", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800", order: 3 },
  { id: "earrings", name: "Earrings", slug: "earrings", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800", order: 4 },
  { id: "pendants", name: "Pendants", slug: "pendants", image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=800", order: 5 },
];

// Seed Products (using local products as source)
import { SEED_PRODUCTS } from "../data/products";

// Seed Coupons
const coupons = [
  {
    code: "AURUM10",
    type: "percentage",
    value: 10,
    minOrderValue: 999,
    maxDiscount: 500,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    usageLimit: 1000,
    usedCount: 0,
    isActive: true,
  },
  {
    code: "WELCOME5",
    type: "percentage",
    value: 5,
    minOrderValue: 499,
    maxDiscount: 1000,
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    usageLimit: 5000,
    usedCount: 0,
    isActive: true,
  },
];

async function seed() {
  console.log("🌱 Starting Firestore Seeding...");

  // Delete existing items to avoid pollution (like watches from cloned database)
  console.log("Cleaning up existing categories, products, and coupons...");
  const deleteCollection = async (collectionPath: string) => {
    const snapshot = await db.collection(collectionPath).get();
    const batch = db.batch();
    snapshot.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });
    await batch.commit();
  };

  try {
    await deleteCollection("categories");
    await deleteCollection("products");
    await deleteCollection("coupons");
    console.log("🧹 Cleanup complete.");
  } catch (err) {
    console.warn("⚠️ Cleanup warning (collections may be empty):", err);
  }

  // Write Categories
  console.log("Adding categories...");
  for (const cat of categories) {
    await db.collection("categories").doc(cat.id).set(cat);
  }

  // Write Products
  console.log("Adding products...");
  for (const prod of SEED_PRODUCTS) {
    const firestoreProduct = {
      ...prod,
      createdAt: new Date(), // Convert mockTimestamp to actual Date object for admin SDK
    };
    await db.collection("products").doc(prod.id).set(firestoreProduct);
  }

  // Write Coupons
  console.log("Adding coupons...");
  for (const coup of coupons) {
    await db.collection("coupons").doc(coup.code).set(coup);
  }

  console.log("✅ Firestore seeded successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
