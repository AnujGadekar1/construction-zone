// Path: app/api/user/purchases/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  try {
    // 1. Validate Session
    const user = await getSessionUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized access. Please log in." }, 
        { status: 401 }
      );
    }

    // 2. Fetch Data (Ordered by newest first)
    const purchases = await prisma.purchase.findMany({
      where: { userId: user.userId },
      include: { product: true },
      orderBy: { createdAt: "desc" } // Ensures latest purchases show up first
    });

    // 3. Data Transformation / Sanitization
    // Inject the fallback placeholder if the database record is missing a thumbnail
    const sanitizedPurchases = purchases.map((item) => ({
      ...item,
      product: {
        ...item.product,
        thumbnail: item.product.thumbnail || "/placeholder.png",
      }
    }));

    // 4. Return formatted payload
    return NextResponse.json(sanitizedPurchases, { status: 200 });

  } catch (error) {
    // Log the actual error to the server console for debugging, 
    // but return a clean generic message to the client.
    console.error("[API_PURCHASES_GET_ERROR]:", error);
    
    return NextResponse.json(
      { error: "Internal server error while fetching library." }, 
      { status: 500 }
    );
  }
}