import { NextResponse } from "next/server";
import { DEFAULT_DEMO_USER } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({
    user: DEFAULT_DEMO_USER,
    status: "authenticated",
  });
}

export async function POST() {
  return NextResponse.json({
    user: DEFAULT_DEMO_USER,
    message: "Authenticated successfully as demo user.",
  });
}
