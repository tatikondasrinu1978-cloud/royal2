import { NextResponse } from "next/server";
import { setAdminSession } from "@/lib/server/auth";

export async function POST(request: Request) {
  const { username, password } = await request.json();
  const expectedUsername = process.env.ADMIN_USERNAME || "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD || "RoyalFancyStore@2026";
  if (username !== expectedUsername || password !== expectedPassword) {
    return NextResponse.json({ error: "Invalid admin credentials" }, { status: 401 });
  }
  await setAdminSession(username);
  return NextResponse.json({ ok: true });
}
