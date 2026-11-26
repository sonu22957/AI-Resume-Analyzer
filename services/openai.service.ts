import type { AnalysisResult } from "@/types";
import { analyzeResumeContent } from "./analysis.service";

/**
 * AI Resume Analysis Service.
 * If an OPENAI_API_KEY is configured in the environment, calls the AI API for customized
 * deep feedback. Otherwise, seamlessly falls back to the native heuristic analysis engine.
 */
export async function generateAIResumeAnalysis(
  resumeText: string,
  fileName: string,
  fileSize: number,
  targetRole?: string,
  jobDescription?: string
): Promise<AnalysisResult> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    // Run the native analyzer engine
    return analyzeResumeContent(
      resumeText,
      fileName,
      fileSize,
      targetRole,
      jobDescription
    );
  }

  try {
    const prompt = `You are a world-class ATS Resume Reviewer and Senior Recruiter.
Analyze the following resume text for the target role: "${targetRole || "Software Engineer"}".
${jobDescription ? `Target Job Description:\n${jobDescription}\n` : ""}

Resume Content:
${resumeText.slice(0, 6000)}

Respond ONLY with a valid JSON object matching this schema:
{
  "overallScore": number (0-100),
  "scoreBreakdown": {
    "atsScore": number (0-100),
    "contentScore": number (0-100),
    "skillsScore": number (0-100),
    "formattingScore": number (0-100)
  },
  "summary": string,
  "strengths": string[],
  "weaknesses": string[],
  "matchedSkills": string[],
  "missingSkills": string[],
  "softSkills": string[],
  "recommendations": [
    { "category": string, "suggestion": string, "priority": "high" | "medium" | "low" }
  ],
  "atsFeedback": [
    { "check": string, "status": "pass" | "warning" | "fail", "detail": string }
  ],
  "keywordDensity": [
    { "keyword": string, "count": number }
  ]
}`;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      }),
    });

    if (!res.ok) {
      console.warn("OpenAI API call failed, falling back to local heuristic analysis.");
      return analyzeResumeContent(resumeText, fileName, fileSize, targetRole, jobDescription);
    }

    const json = await res.json();
    const content = json.choices?.[0]?.message?.content;
    const parsed = JSON.parse(content);

    return {
      id: `analysis-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      fileName,
      fileSize,
      createdAt: new Date().toISOString(),
      targetRole,
      overallScore: parsed.overallScore ?? 75,
      scoreBreakdown: parsed.scoreBreakdown ?? {
        atsScore: 75,
        contentScore: 75,
        skillsScore: 75,
        formattingScore: 75,
      },
      summary: parsed.summary ?? "Resume analyzed successfully.",
      strengths: parsed.strengths ?? [],
      weaknesses: parsed.weaknesses ?? [],
      matchedSkills: parsed.matchedSkills ?? [],
      missingSkills: parsed.missingSkills ?? [],
      softSkills: parsed.softSkills ?? [],
      recommendations: parsed.recommendations ?? [],
      atsFeedback: parsed.atsFeedback ?? [],
      keywordDensity: parsed.keywordDensity ?? [],
    };
  } catch (error) {
    console.error("AI Analysis encountered an error, using native heuristic engine:", error);
    return analyzeResumeContent(resumeText, fileName, fileSize, targetRole, jobDescription);
  }
}
