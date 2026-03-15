// Path: app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // STRICT SEPARATION: Block admin from using the regular login
    if (normalizedEmail === "admin@gmail.com") {
      return NextResponse.json(
        { error: "Security Policy: Please use the dedicated Admin Portal to log in." },
        { status: 403 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return NextResponse.json({ error: "Invalid login credentials." }, { status: 401 });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return NextResponse.json({ error: "Invalid login credentials." }, { status: 401 });
    }

    // Regular users are NOT admins
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        isAdmin: false 
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    return NextResponse.json({
      message: "Login successful.",
      token,
      user: { id: user.id, name: user.name, email: user.email, isAdmin: false },
    }, { status: 200 });

  } catch (error) {
    console.error("[LOGIN_ERROR]:", error);
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }
}