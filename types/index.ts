export interface ScoreBreakdown {
  atsScore: number;
  contentScore: number;
  skillsScore: number;
  formattingScore: number;
}

export interface Recommendation {
  category: string;
  suggestion: string;
  priority: "high" | "medium" | "low";
}

export interface ATSCheck {
  check: string;
  status: "pass" | "warning" | "fail";
  detail: string;
}

export interface KeywordMatch {
  keyword: string;
  count: number;
}

export interface AnalysisResult {
  id: string;
  fileName: string;
  fileSize: number;
  createdAt: string;
  targetRole?: string;
  overallScore: number;
  scoreBreakdown: ScoreBreakdown;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  matchedSkills: string[];
  missingSkills: string[];
  softSkills: string[];
  recommendations: Recommendation[];
  atsFeedback: ATSCheck[];
  keywordDensity: KeywordMatch[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: "free" | "pro";
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
