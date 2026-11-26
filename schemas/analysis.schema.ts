import { z } from "zod";

export const analysisRequestSchema = z.object({
  targetRole: z
    .string()
    .max(100, "Target role must be under 100 characters")
    .optional(),
  jobDescription: z
    .string()
    .max(5000, "Job description must be under 5000 characters")
    .optional(),
});

export const scoreBreakdownSchema = z.object({
  atsScore: z.number().min(0).max(100),
  contentScore: z.number().min(0).max(100),
  skillsScore: z.number().min(0).max(100),
  formattingScore: z.number().min(0).max(100),
});

export const recommendationSchema = z.object({
  category: z.string(),
  suggestion: z.string(),
  priority: z.enum(["high", "medium", "low"]),
});

export const atsFeedbackSchema = z.object({
  check: z.string(),
  status: z.enum(["pass", "warning", "fail"]),
  detail: z.string(),
});

export const analysisResultSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  fileSize: z.number(),
  createdAt: z.string(),
  targetRole: z.string().optional(),
  overallScore: z.number().min(0).max(100),
  scoreBreakdown: scoreBreakdownSchema,
  summary: z.string(),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  matchedSkills: z.array(z.string()),
  missingSkills: z.array(z.string()),
  softSkills: z.array(z.string()),
  recommendations: z.array(recommendationSchema),
  atsFeedback: z.array(atsFeedbackSchema),
  keywordDensity: z.array(
    z.object({
      keyword: z.string(),
      count: z.number(),
    })
  ),
});

export type AnalysisRequestInput = z.infer<typeof analysisRequestSchema>;
export type AnalysisResultOutput = z.infer<typeof analysisResultSchema>;
