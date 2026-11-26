import mongoose, { Schema, Document, Model } from "mongoose";
import type { AnalysisResult } from "@/types";

export type IAnalysis = AnalysisResult;

export interface IAnalysisDocument extends Omit<AnalysisResult, "id">, Document {
  id: string;
}

const ScoreBreakdownSchema = new Schema(
  {
    atsScore: { type: Number, required: true },
    contentScore: { type: Number, required: true },
    skillsScore: { type: Number, required: true },
    formattingScore: { type: Number, required: true },
  },
  { _id: false }
);

const RecommendationSchema = new Schema(
  {
    category: { type: String, required: true },
    suggestion: { type: String, required: true },
    priority: {
      type: String,
      enum: ["high", "medium", "low"],
      required: true,
    },
  },
  { _id: false }
);

const ATSCheckSchema = new Schema(
  {
    check: { type: String, required: true },
    status: {
      type: String,
      enum: ["pass", "warning", "fail"],
      required: true,
    },
    detail: { type: String, required: true },
  },
  { _id: false }
);

const KeywordMatchSchema = new Schema(
  {
    keyword: { type: String, required: true },
    count: { type: Number, required: true },
  },
  { _id: false }
);

const AnalysisSchema = new Schema<IAnalysisDocument>(
  {
    id: { type: String, required: true, unique: true, index: true },
    fileName: { type: String, required: true },
    fileSize: { type: Number, required: true },
    createdAt: { type: String, required: true },
    targetRole: { type: String },
    overallScore: { type: Number, required: true },
    scoreBreakdown: { type: ScoreBreakdownSchema, required: true },
    summary: { type: String, required: true },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    matchedSkills: [{ type: String }],
    missingSkills: [{ type: String }],
    softSkills: [{ type: String }],
    recommendations: [RecommendationSchema],
    atsFeedback: [ATSCheckSchema],
    keywordDensity: [KeywordMatchSchema],
  },
  {
    timestamps: true,
  }
);

export const AnalysisModel: Model<IAnalysisDocument> =
  mongoose.models.Analysis ||
  mongoose.model<IAnalysisDocument>("Analysis", AnalysisSchema);
