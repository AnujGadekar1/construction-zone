// Path: app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    // 1. Strict Input Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required." },
        { status: 400 } // Bad Request
      );
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Password strength enforcement
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    // Normalize email and name to prevent duplicate bypasses or messy DB entries
    const normalizedEmail = email.toLowerCase().trim();
    const sanitizedName = name.trim();

    // 2. Check for existing user
    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 } // 409 Conflict is the correct semantic status here
      );
    }

    // 3. Hash Password (Cost factor 12 provides a great balance of security and performance)
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create User in Database
    const user = await prisma.user.create({
      data: {
        name: sanitizedName,
        email: normalizedEmail,
        password: hashedPassword,
        // isAdmin will automatically default to false based on your Prisma schema
      },
    });

    // 5. Return Sanitized Payload (NEVER send the hashed password back to the client)
    return NextResponse.json({
      message: "Account created successfully.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    }, { status: 201 }); // 201 Created

  } catch (error) {
    // 6. Structured Error Logging
    console.error("[REGISTER_ERROR]:", error);

    return NextResponse.json(
      { error: "Failed to create account. Please try again." },
      { status: 500 } // Internal Server Error
    );
  }
}