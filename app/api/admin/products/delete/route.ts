// Path: app/api/admin/products/delete/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth"; // Secure the route

export async function POST(req: Request) {
  try {
    // 1. Authenticate Admin
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Forbidden. Admin access required." }, { status: 403 });
    }

    const { productId } = await req.json();

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    // 2. Safe Deletion (Handling Foreign Keys)
    // If a product has been bought, Prisma will block deletion unless we delete 
    // the related Orders and Purchases first. We use a transaction to do this safely.
    await prisma.$transaction([
      prisma.order.deleteMany({ where: { productId: Number(productId) } }),
      prisma.purchase.deleteMany({ where: { productId: Number(productId) } }),
      prisma.product.delete({ where: { id: Number(productId) } }),
    ]);

    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 });

  } catch (error) {
    console.error("[DELETE_PRODUCT_ERROR]:", error);
    return NextResponse.json(
      { error: "Failed to delete product. It may not exist." },
      { status: 500 }
    );
  }
}