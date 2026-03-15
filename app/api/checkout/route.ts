// Path: app/api/checkout/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    // 1. Authenticate Request
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please log in to purchase." }, { status: 401 });
    }

    const { productId } = await req.json();

    if (!productId) {
      return NextResponse.json({ error: "Product ID is required." }, { status: 400 });
    }

    // 2. Validate Product Exists
    const product = await prisma.product.findUnique({
      where: { id: Number(productId) },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    // 3. Prevent Duplicate Purchases
    const existingPurchase = await prisma.purchase.findFirst({
      where: {
        userId: user.userId,
        productId: Number(productId),
      },
    });

    if (existingPurchase) {
      return NextResponse.json(
        { error: "You already own this product. Check your library!" }, 
        { status: 409 } // 409 Conflict
      );
    }

    // 4. Process Payment & Grant Access (Using a transaction)
    // A transaction ensures that if the Purchase fails to create, the Order rolls back
    const [order, purchase] = await prisma.$transaction([
      prisma.order.create({
        data: {
          userId: user.userId,
          productId: Number(productId),
          paymentId: "dummy_payment_id_" + Date.now(),
          amount: product.price, // Use actual product price instead of 0
          status: "paid",
        },
      }),
      prisma.purchase.create({
        data: {
          userId: user.userId,
          productId: Number(productId),
        },
      }),
    ]);

    return NextResponse.json({ 
      message: "Payment successful! Item added to your library.", 
      order 
    }, { status: 200 });

  } catch (error) {
    console.error("[CHECKOUT_ERROR]:", error);
    return NextResponse.json({ error: "Checkout failed. Please try again." }, { status: 500 });
  }
}