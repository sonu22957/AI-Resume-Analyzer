import { NextResponse } from "next/server";
import { DEFAULT_DEMO_USER } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({
    success: true,
    user: DEFAULT_DEMO_USER,
  });
}
