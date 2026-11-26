import { NextResponse } from "next/server";
import { extractTextFromPdf } from "@/services/pdf.service";
import { generateAIResumeAnalysis } from "@/services/openai.service";
import { saveAnalysis } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    // 1. Rate Limiting Check (by client IP or fallback)
    const ip = request.headers.get("x-forwarded-for") || "anonymous";
    const rateCheck = checkRateLimit(ip, 25);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait a moment before analyzing again.",
        },
        { status: 429 }
      );
    }

    // 2. Parse FormData
    const formData = await request.formData();
    const file = formData.get("resume");
    const targetRole = (formData.get("targetRole") as string) || "Full Stack Developer";
    const jobDescription = (formData.get("jobDescription") as string) || "";

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select or upload a resume file.",
        },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        {
          success: false,
          message: "Only PDF files are supported.",
        },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        {
          success: false,
          message: "File size must be 5 MB or less.",
        },
        { status: 400 }
      );
    }

    // 3. Extract text from PDF buffer
    const arrayBuffer = await file.arrayBuffer();
    const extractedText = await extractTextFromPdf(arrayBuffer);

    // 4. Run AI / Heuristic Analysis
    const analysis = await generateAIResumeAnalysis(
      extractedText,
      file.name,
      file.size,
      targetRole,
      jobDescription
    );

    // 5. Persist Analysis
    await saveAnalysis(analysis);

    return NextResponse.json(
      {
        success: true,
        message: "Resume analyzed successfully!",
        data: analysis,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Resume Analysis API Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while analyzing the resume.",
      },
      { status: 500 }
    );
  }
}
