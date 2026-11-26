import { NextResponse } from "next/server";
import { getAnalysisById, deleteAnalysis } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const analysis = await getAnalysisById(id);

    if (!analysis) {
      return NextResponse.json(
        { success: false, message: "Analysis not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error("Error fetching analysis:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch analysis." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const deleted = await deleteAnalysis(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Analysis not found or could not be deleted." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Analysis deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting analysis:", error);
    return NextResponse.json(
      { success: false, message: "Failed to delete analysis." },
      { status: 500 }
    );
  }
}
