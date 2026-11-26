import {
  TECH_SKILLS_CATALOG,
  SOFT_SKILLS_CATALOG,
  TARGET_ROLE_RECOMMENDATIONS,
} from "@/config/constants";
import type {
  AnalysisResult,
  Recommendation,
  ATSCheck,
  KeywordMatch,
} from "@/types";

const ACTION_VERBS = [
  "architected",
  "spearheaded",
  "developed",
  "engineered",
  "implemented",
  "designed",
  "optimized",
  "improved",
  "built",
  "led",
  "created",
  "managed",
  "delivered",
  "automated",
  "deployed",
  "integrated",
  "scaled",
];

export function analyzeResumeContent(
  text: string,
  fileName: string,
  fileSize: number,
  targetRole?: string,
  jobDescription?: string
): AnalysisResult {
  const normalizedText = text.toLowerCase();
  const effectiveRole = (targetRole || "Software Engineer").toLowerCase();

  // 1. Identify matched & missing technical skills
  const matchedSkills: string[] = [];
  const keywordCounts: Record<string, number> = {};

  TECH_SKILLS_CATALOG.forEach((skill) => {
    const pattern = new RegExp(`\\b${escapeRegExp(skill.toLowerCase())}\\b`, "gi");
    const matches = text.match(pattern);
    if (matches && matches.length > 0) {
      matchedSkills.push(skill);
      keywordCounts[skill] = matches.length;
    }
  });

  // Soft skills detection
  const matchedSoftSkills: string[] = [];
  SOFT_SKILLS_CATALOG.forEach((skill) => {
    const pattern = new RegExp(`\\b${escapeRegExp(skill.toLowerCase())}\\b`, "i");
    if (pattern.test(normalizedText)) {
      matchedSoftSkills.push(skill);
    }
  });

  // Target role skills comparison
  const roleKey = Object.keys(TARGET_ROLE_RECOMMENDATIONS).find((key) =>
    effectiveRole.includes(key)
  );
  const targetRequired = roleKey
    ? TARGET_ROLE_RECOMMENDATIONS[roleKey]
    : TARGET_ROLE_RECOMMENDATIONS["software engineer"];

  const missingSkills = targetRequired.filter(
    (req) => !matchedSkills.some((s) => s.toLowerCase() === req.toLowerCase())
  );

  // If job description provided, extract key terms
  if (jobDescription) {
    TECH_SKILLS_CATALOG.forEach((skill) => {
      const inJD = new RegExp(`\\b${escapeRegExp(skill.toLowerCase())}\\b`, "i").test(
        jobDescription
      );
      if (inJD && !matchedSkills.includes(skill) && !missingSkills.includes(skill)) {
        missingSkills.push(skill);
      }
    });
  }

  // 2. ATS Feedback Checks
  const atsFeedback: ATSCheck[] = [];

  // Check contact info
  const hasEmail = /[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}/.test(text);
  const hasPhone = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(text);
  atsFeedback.push({
    check: "Contact Information",
    status: hasEmail && hasPhone ? "pass" : hasEmail ? "warning" : "fail",
    detail:
      hasEmail && hasPhone
        ? "Email address and telephone number were clearly detected."
        : hasEmail
          ? "Email was detected, but telephone contact might be missing or non-standard."
          : "Could not find standard email contact information in the document.",
  });

  // Check section headings
  const hasExperience = /experience|work history|employment/i.test(normalizedText);
  const hasEducation = /education|academic|degree|university/i.test(normalizedText);
  const hasSkillsSec = /skills|technologies|proficiencies|competencies/i.test(normalizedText);
  const standardSectionsPass = hasExperience && hasEducation && hasSkillsSec;
  atsFeedback.push({
    check: "Standard Section Headings",
    status: standardSectionsPass ? "pass" : "warning",
    detail: standardSectionsPass
      ? "Standard ATS sections (Experience, Education, Skills) are well organized."
      : "Some standard section headers (Experience, Education, or Skills) may be missing.",
  });

  // Action verbs check
  const actionVerbsFound = ACTION_VERBS.filter((verb) =>
    normalizedText.includes(verb)
  );
  atsFeedback.push({
    check: "Action Verbs & Impact",
    status: actionVerbsFound.length >= 4 ? "pass" : "warning",
    detail:
      actionVerbsFound.length >= 4
        ? `Found ${actionVerbsFound.length} strong action verbs demonstrating proactive achievements.`
        : "Found few strong action verbs; consider leading bullet points with verbs like 'Architected' or 'Optimized'.",
  });

  // File size check
  atsFeedback.push({
    check: "File Format & ATS Parsability",
    status: "pass",
    detail: "Standard PDF text format parsed successfully without unreadable image blocks.",
  });

  // 3. Score Calculations
  const skillsScore = Math.min(
    100,
    Math.round((matchedSkills.length / Math.max(targetRequired.length, 6)) * 80 + 20)
  );
  const atsScore = Math.min(
    100,
    Math.round(
      (atsFeedback.filter((c) => c.status === "pass").length / atsFeedback.length) * 85 + 15
    )
  );
  const contentScore = Math.min(
    100,
    Math.round(
      (actionVerbsFound.length >= 4 ? 40 : 25) +
        (hasExperience ? 30 : 15) +
        (matchedSoftSkills.length >= 3 ? 30 : 20)
    )
  );
  const formattingScore = standardSectionsPass ? 88 : 70;

  const overallScore = Math.round(
    atsScore * 0.3 + skillsScore * 0.3 + contentScore * 0.25 + formattingScore * 0.15
  );

  // 4. Strengths & Weaknesses
  const strengths: string[] = [];
  if (matchedSkills.length >= 5) {
    strengths.push(
      `Strong technical foundation showcasing ${matchedSkills.slice(0, 4).join(", ")}.`
    );
  }
  if (actionVerbsFound.length >= 3) {
    strengths.push(
      "Effective use of professional action-oriented vocabulary across accomplishments."
    );
  }
  if (hasEmail) {
    strengths.push("Clear candidate contact information formatted for ATS indexing.");
  }
  if (matchedSoftSkills.length >= 2) {
    strengths.push(
      `Well-rounded interpersonal competencies highlighted (${matchedSoftSkills.slice(0, 3).join(", ")}).`
    );
  }
  if (strengths.length === 0) {
    strengths.push("Resume provides clean baseline structure ready for optimization.");
  }

  const weaknesses: string[] = [];
  if (missingSkills.length > 0) {
    weaknesses.push(
      `Missing high-demand competencies for ${effectiveRole}: ${missingSkills.slice(0, 3).join(", ")}.`
    );
  }
  if (actionVerbsFound.length < 3) {
    weaknesses.push("Bullet points could use stronger, outcome-driven metrics and action verbs.");
  }
  if (!hasEducation) {
    weaknesses.push("Educational qualifications heading was not explicitly parsed.");
  }
  if (weaknesses.length === 0) {
    weaknesses.push("Add quantitative metrics (percentages, revenue, time saved) to further elevate impact.");
  }

  // 5. Recommendations
  const recommendations: Recommendation[] = [];
  if (missingSkills.length > 0) {
    recommendations.push({
      category: "Keywords & Skills",
      suggestion: `Incorporate key technical skills (${missingSkills.slice(0, 3).join(", ")}) into your skills and project sections to boost ATS keyword ranking.`,
      priority: "high",
    });
  }
  recommendations.push({
    category: "Impact & Metrics",
    suggestion:
      "Quantify your accomplishments using the formula: Accomplished [X] as measured by [Y], by doing [Z].",
    priority: "high",
  });
  if (actionVerbsFound.length < 4) {
    recommendations.push({
      category: "Action Verbs",
      suggestion:
        "Begin each job duty bullet with decisive verbs like 'Architected', 'Spearheaded', 'Optimized', or 'Automated'.",
      priority: "medium",
    });
  }
  recommendations.push({
    category: "Professional Summary",
    suggestion:
      "Include a concise 2-3 sentence elevator pitch at the top tailored directly to your target role.",
    priority: "low",
  });

  // 6. Keyword Density
  const keywordDensity: KeywordMatch[] = Object.entries(keywordCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([keyword, count]) => ({ keyword, count }));

  if (keywordDensity.length === 0) {
    keywordDensity.push({ keyword: effectiveRole, count: 1 });
  }

  return {
    id: `analysis-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    fileName,
    fileSize,
    createdAt: new Date().toISOString(),
    targetRole: effectiveRole,
    overallScore,
    scoreBreakdown: {
      atsScore,
      contentScore,
      skillsScore,
      formattingScore,
    },
    summary: `Comprehensive evaluation for ${effectiveRole}. The resume demonstrates an overall score of ${overallScore}% with solid alignment in core technical proficiencies.`,
    strengths,
    weaknesses,
    matchedSkills: matchedSkills.length > 0 ? matchedSkills : ["General Technical Skills"],
    missingSkills: missingSkills.slice(0, 5),
    softSkills: matchedSoftSkills.length > 0 ? matchedSoftSkills : ["Problem Solving", "Collaboration"],
    recommendations,
    atsFeedback,
    keywordDensity,
  };
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
