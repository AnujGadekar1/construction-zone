// Path: app/api/auth/admin-login/route.ts
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // HARDCODED CREDENTIAL CHECK
    if (normalizedEmail !== "admin@gmail.com" || password !== "Admin123") {
      return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
    }

    // 1. UPSERT THE ADMIN USER
    // This safely ensures the admin account exists in the database and retrieves its real ID
    const hashedAdminPassword = await bcrypt.hash(password, 12);
    
    const adminUser = await prisma.user.upsert({
      where: { email: normalizedEmail },
      update: { 
        isAdmin: true // Ensure their privileges are active
      },
      create: {
        name: "System Administrator",
        email: normalizedEmail,
        password: hashedAdminPassword,
        isAdmin: true,
        role: "admin"
      }
    });

    // 2. GENERATE TOKEN WITH REAL DB ID
    const token = jwt.sign(
      { 
        userId: adminUser.id, // Using the real database ID now
        email: adminUser.email,
        isAdmin: true 
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    return NextResponse.json({
      message: "Admin Access Granted.",
      token,
      user: {
        id: adminUser.id,
        name: adminUser.name,
        email: adminUser.email,
        isAdmin: true,
      },
    }, { status: 200 });

  } catch (error) {
    console.error("[ADMIN_LOGIN_ERROR]:", error);
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }
}