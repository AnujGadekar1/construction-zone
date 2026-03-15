// Path: app/api/download/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import path from "path";
import fs from "fs";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const productId = Number(searchParams.get("productId"));

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const purchase = await prisma.purchase.findFirst({
    where: {
      userId: user.userId, // Authenticated check
      productId
    },
    include: { product: true }
  });

  if (!purchase) {
    return NextResponse.json({ error: "Access denied" }, { status: 403 });
  }

  const filePath = path.join(process.cwd(), "public", purchase.product.fileUrl);
  const file = fs.readFileSync(filePath);

  return new Response(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=${purchase.product.title}.pdf`
    }
  });
}