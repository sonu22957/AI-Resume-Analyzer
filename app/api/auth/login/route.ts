import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/models/User";
import { verifyPassword, DEFAULT_DEMO_USER } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, isDemo } = body;

    // Handle Quick Demo Login
    if (isDemo) {
      return NextResponse.json(
        {
          success: true,
          message: "Signed in as demo user.",
          user: DEFAULT_DEMO_USER,
        },
        { status: 200 }
      );
    }

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Please provide both email and password." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check demo user credentials directly
    if (
      normalizedEmail === DEFAULT_DEMO_USER.email &&
      (password === "demo123" || password === "password")
    ) {
      return NextResponse.json(
        {
          success: true,
          message: "Signed in successfully as Demo User.",
          user: DEFAULT_DEMO_USER,
        },
        { status: 200 }
      );
    }

    // Check MongoDB user
    const db = await connectToDatabase();
    if (db) {
      const user = await UserModel.findOne({ email: normalizedEmail }).exec();
      if (!user) {
        return NextResponse.json(
          { success: false, message: "No account found with this email." },
          { status: 401 }
        );
      }

      if (user.password && !verifyPassword(password, user.password)) {
        return NextResponse.json(
          { success: false, message: "Invalid password. Please check your credentials." },
          { status: 401 }
        );
      }

      return NextResponse.json(
        {
          success: true,
          message: "Signed in successfully!",
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            plan: user.plan || "free",
          },
        },
        { status: 200 }
      );
    }

    // Fallback development mode
    return NextResponse.json(
      {
        success: true,
        message: "Signed in successfully (Local Mode).",
        user: {
          id: `user-${Date.now()}`,
          name: normalizedEmail.split("@")[0],
          email: normalizedEmail,
          plan: "pro",
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred during login." },
      { status: 500 }
    );
  }
}
