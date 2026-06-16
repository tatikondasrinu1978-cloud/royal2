import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
const uidOrEmail = process.argv[2];
const role = process.argv[3] || "admin";

if (!projectId || !clientEmail || !privateKey) {
  throw new Error("Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY before assigning admin roles.");
}

if (!uidOrEmail) {
  throw new Error("Usage: npx tsx scripts/set-admin-role.ts <uid-or-email> [owner|admin]");
}

if (!["owner", "admin"].includes(role)) {
  throw new Error("Role must be owner or admin.");
}

initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });

async function main() {
  const auth = getAuth();
  const user = uidOrEmail.includes("@") ? await auth.getUserByEmail(uidOrEmail) : await auth.getUser(uidOrEmail);
  await auth.setCustomUserClaims(user.uid, { ...(user.customClaims || {}), role });
  console.log(`Assigned role ${role} to ${user.uid}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
