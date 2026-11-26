import { NextResponse } from "next/server";
import { getAnalyses } from "@/lib/db";
import { POST as analyzePOST } from "../analyze/route";

export async function GET() {
  try {
    const list = await getAnalyses();
    return NextResponse.json({
      success: true,
      data: list,
    });
  } catch (error) {
    console.error("Failed to fetch analyses:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch analyses." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  return analyzePOST(request);
}
