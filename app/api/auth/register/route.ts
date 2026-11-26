import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/models/User";
import { hashPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Connect to database
    const db = await connectToDatabase();
    if (db) {
      const existingUser = await UserModel.findOne({ email: normalizedEmail }).exec();
      if (existingUser) {
        return NextResponse.json(
          { success: false, message: "An account with this email already exists." },
          { status: 409 }
        );
      }

      const hashedPassword = hashPassword(password);
      const userId = `user-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

      const newUser = await UserModel.create({
        id: userId,
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        plan: "pro",
      });

      return NextResponse.json(
        {
          success: true,
          message: "Account created successfully!",
          user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            plan: newUser.plan,
          },
        },
        { status: 201 }
      );
    }

    // Local / fallback mode
    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully (Local Session).",
        user: {
          id: `user-${Date.now()}`,
          name: name.trim(),
          email: normalizedEmail,
          plan: "pro",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register Error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred during registration." },
      { status: 500 }
    );
  }
}
