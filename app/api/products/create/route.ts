// Path: app/api/products/create/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { title, description, price, type, fileUrl, thumbnail } = await req.json();

    if (!title || !description || !price || !type || !fileUrl) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        title,
        description,
        price,
        type,
        fileUrl,
        thumbnail,
      },
    });

    return NextResponse.json({
      message: "Product created successfully",
      product,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}