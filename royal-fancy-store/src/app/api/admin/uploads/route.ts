import { NextResponse } from "next/server";
import { getAdminStorage } from "@/lib/firebase/admin";
import { isAdminAuthenticated } from "@/lib/server/auth";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const storage = getAdminStorage();
  if (!storage) return NextResponse.json({ error: "Firebase Storage is not configured" }, { status: 503 });

  const form = await request.formData();
  const files = form.getAll("images").filter((file): file is File => file instanceof File);
  if (!files.length) return NextResponse.json({ error: "No images uploaded" }, { status: 400 });

  const bucket = storage.bucket();
  const urls = await Promise.all(
    files.map(async (file) => {
      const bytes = Buffer.from(await file.arrayBuffer());
      const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "-").toLowerCase();
      const path = `product-images/${Date.now()}-${safeName}`;
      const remote = bucket.file(path);
      await remote.save(bytes, {
        contentType: file.type,
        metadata: { cacheControl: "public, max-age=31536000" }
      });
      await remote.makePublic();
      return `https://storage.googleapis.com/${bucket.name}/${path}`;
    })
  );

  return NextResponse.json({ urls });
}
