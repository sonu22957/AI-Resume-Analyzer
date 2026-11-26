import { describe, it } from "node:test";
import assert from "node:assert";
import { analysisResultSchema } from "../schemas/analysis.schema.ts";

describe("Analysis Schema Validation", () => {
  it("should validate a complete valid analysis result", () => {
    const validData = {
      id: "analysis-test-1",
      fileName: "test_resume.pdf",
      fileSize: 1024,
      createdAt: new Date().toISOString(),
      targetRole: "Frontend Developer",
      overallScore: 85,
      scoreBreakdown: {
        atsScore: 90,
        contentScore: 80,
        skillsScore: 85,
        formattingScore: 85,
      },
      summary: "Great frontend resume.",
      strengths: ["Strong React experience"],
      weaknesses: ["Needs more unit tests"],
      matchedSkills: ["React", "TypeScript"],
      missingSkills: ["Jest"],
      softSkills: ["Communication"],
      recommendations: [
        {
          category: "Skills",
          suggestion: "Add Jest testing library",
          priority: "high" as const,
        },
      ],
      atsFeedback: [
        {
          check: "File Format",
          status: "pass" as const,
          detail: "Standard PDF text format parsed successfully.",
        },
      ],
      keywordDensity: [{ keyword: "React", count: 4 }],
    };

    const parsed = analysisResultSchema.safeParse(validData);
    assert.strictEqual(parsed.success, true);
  });
});
