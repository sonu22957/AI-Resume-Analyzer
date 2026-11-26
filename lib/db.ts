import mongoose from "mongoose";
import type { AnalysisResult } from "@/types";
import { AnalysisModel } from "@/models/Analysis";
import fs from "fs";
import path from "path";

// ----------------------------------------------------
// MongoDB Connection Caching for Next.js
// ----------------------------------------------------
const MONGODB_URI = process.env.MONGODB_URI;

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache || {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

export async function connectToDatabase(): Promise<typeof mongoose | null> {
  if (!MONGODB_URI) {
    return null;
  }

  if (cached.conn && cached.conn.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 3000, // 3s fast timeout for fallback
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongooseInstance) => {
        console.log("Connected to MongoDB successfully.");
        return mongooseInstance;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    console.warn(
      "MongoDB server unreachable, using local storage engine:",
      error instanceof Error ? error.message : String(error)
    );
    return null;
  }
}

// ----------------------------------------------------
// Initial Demo Seed Data
// ----------------------------------------------------
const INITIAL_ANALYSES: AnalysisResult[] = [
  {
    id: "analysis-1",
    fileName: "Alex_Morgan_Frontend_Resume.pdf",
    fileSize: 142000,
    createdAt: "2026-11-20T10:00:00.000Z",
    targetRole: "Frontend Developer",
    overallScore: 85,
    scoreBreakdown: {
      atsScore: 88,
      contentScore: 82,
      skillsScore: 90,
      formattingScore: 80,
    },
    summary:
      "Strong frontend resume highlighting 4+ years of React and TypeScript experience with quantifiable metrics in web performance and design systems.",
    strengths: [
      "Clear quantifiable impact (e.g. improved page load time by 34%)",
      "Excellent coverage of modern frontend tech stack (React, Next.js, Tailwind)",
      "Clean reverse-chronological layout with standard section headings",
    ],
    weaknesses: [
      "Could elaborate more on unit and integration testing experience (Jest, Cypress)",
      "Lack of explicit mention of state management libraries like Redux or Zustand",
    ],
    matchedSkills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Git",
      "REST API",
    ],
    missingSkills: ["Jest", "Cypress", "GraphQL", "CI/CD"],
    softSkills: [
      "Communication",
      "Agile / Scrum",
      "Teamwork",
      "Problem Solving",
    ],
    recommendations: [
      {
        category: "Skills",
        suggestion:
          "Add automated testing libraries (e.g., Jest, React Testing Library) to your skills section to satisfy ATS requirements.",
        priority: "high",
      },
      {
        category: "Experience",
        suggestion:
          "Include links to live projects or your GitHub repository to demonstrate code quality.",
        priority: "medium",
      },
      {
        category: "Summary",
        suggestion:
          "Craft a targeted 2-sentence professional summary at the very top emphasizing your domain expertise.",
        priority: "low",
      },
    ],
    atsFeedback: [
      {
        check: "File Format",
        status: "pass",
        detail:
          "Standard PDF text format parsed successfully without unreadable image blocks.",
      },
      {
        check: "Contact Details",
        status: "pass",
        detail: "Full email, phone number, and LinkedIn profile detected.",
      },
      {
        check: "Headings Structure",
        status: "pass",
        detail:
          "Standard ATS headings (Experience, Education, Skills) are present.",
      },
      {
        check: "Keyword Optimization",
        status: "warning",
        detail:
          "Some role-critical keywords like 'Unit Testing' and 'CI/CD' are absent.",
      },
    ],
    keywordDensity: [
      { keyword: "React", count: 7 },
      { keyword: "TypeScript", count: 5 },
      { keyword: "Frontend", count: 4 },
      { keyword: "Next.js", count: 3 },
      { keyword: "Performance", count: 2 },
    ],
  },
  {
    id: "analysis-2",
    fileName: "Senior_Fullstack_Engineer.pdf",
    fileSize: 185000,
    createdAt: "2026-11-18T14:30:00.000Z",
    targetRole: "Full Stack Developer",
    overallScore: 72,
    scoreBreakdown: {
      atsScore: 70,
      contentScore: 75,
      skillsScore: 76,
      formattingScore: 68,
    },
    summary:
      "Solid full stack engineering profile covering Node.js and React. Can be upgraded with stronger action verbs and clearer architectural accomplishments.",
    strengths: [
      "Comprehensive full-stack experience spanning database design to UI",
      "Demonstrated experience with PostgreSQL, Docker, and Node.js APIs",
    ],
    weaknesses: [
      "Multiple bullet points describe duties rather than measurable results",
      "Two-column table formatting may cause extraction jitter on older ATS systems",
    ],
    matchedSkills: [
      "Node.js",
      "React",
      "JavaScript",
      "PostgreSQL",
      "Express",
      "Docker",
      "REST API",
      "Git",
    ],
    missingSkills: ["AWS", "Kubernetes", "TypeScript", "Redis"],
    softSkills: ["Leadership", "Analytical Skills", "Mentorship"],
    recommendations: [
      {
        category: "Formatting",
        suggestion:
          "Switch from a two-column table format to a single-column ATS-friendly structure.",
        priority: "high",
      },
      {
        category: "Content",
        suggestion:
          "Start each bullet with an active verb (e.g., 'Architected', 'Spearheaded', 'Optimized') followed by metrics.",
        priority: "high",
      },
    ],
    atsFeedback: [
      {
        check: "File Format",
        status: "pass",
        detail: "Valid PDF format.",
      },
      {
        check: "Contact Details",
        status: "pass",
        detail: "Contact information parsed cleanly.",
      },
      {
        check: "Layout Readability",
        status: "warning",
        detail:
          "Multi-column elements may not parse consistently across all legacy ATS scanners.",
      },
    ],
    keywordDensity: [
      { keyword: "Node.js", count: 6 },
      { keyword: "PostgreSQL", count: 4 },
      { keyword: "API", count: 4 },
      { keyword: "Docker", count: 3 },
    ],
  },
];

// Local file storage fallback
const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "analyses.json");

function readStoredAnalyses(): AnalysisResult[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn("Could not read stored analyses, using initial data", error);
  }
  return INITIAL_ANALYSES;
}

function writeStoredAnalyses(analyses: AnalysisResult[]): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(analyses, null, 2), "utf-8");
  } catch (error) {
    console.warn("Could not persist analyses to disk", error);
  }
}

let inMemoryAnalyses: AnalysisResult[] = readStoredAnalyses();

// Helper to format Mongoose document to clean AnalysisResult
function formatMongoDoc(doc: unknown): AnalysisResult {
  const d = doc as Record<string, unknown>;
  return {
    id: String(d.id),
    fileName: String(d.fileName),
    fileSize: Number(d.fileSize),
    createdAt: String(d.createdAt),
    targetRole: d.targetRole ? String(d.targetRole) : undefined,
    overallScore: Number(d.overallScore),
    scoreBreakdown: d.scoreBreakdown as AnalysisResult["scoreBreakdown"],
    summary: String(d.summary),
    strengths: (d.strengths as string[]) || [],
    weaknesses: (d.weaknesses as string[]) || [],
    matchedSkills: (d.matchedSkills as string[]) || [],
    missingSkills: (d.missingSkills as string[]) || [],
    softSkills: (d.softSkills as string[]) || [],
    recommendations: (d.recommendations as AnalysisResult["recommendations"]) || [],
    atsFeedback: (d.atsFeedback as AnalysisResult["atsFeedback"]) || [],
    keywordDensity: (d.keywordDensity as AnalysisResult["keywordDensity"]) || [],
  };
}

// ----------------------------------------------------
// Public Database Operations
// ----------------------------------------------------

export async function getAnalyses(): Promise<AnalysisResult[]> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const docs = await AnalysisModel.find({})
        .sort({ createdAt: -1 })
        .lean()
        .exec();

      if (docs.length > 0) {
        return docs.map(formatMongoDoc);
      }
      // If MongoDB collection is empty, seed with initial analyses
      await AnalysisModel.insertMany(INITIAL_ANALYSES);
      return INITIAL_ANALYSES;
    } catch (err) {
      console.warn("MongoDB find error, falling back to local store:", err);
    }
  }

  return [...inMemoryAnalyses].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getAnalysisById(
  id: string
): Promise<AnalysisResult | null> {
  const db = await connectToDatabase();
  if (db) {
    try {
      const doc = await AnalysisModel.findOne({ id }).lean().exec();
      if (doc) {
        return formatMongoDoc(doc);
      }
    } catch (err) {
      console.warn("MongoDB findOne error, falling back to local store:", err);
    }
  }

  const analysis = inMemoryAnalyses.find((item) => item.id === id);
  return analysis ? { ...analysis } : null;
}

export async function saveAnalysis(
  analysis: AnalysisResult
): Promise<AnalysisResult> {
  const db = await connectToDatabase();
  if (db) {
    try {
      await AnalysisModel.findOneAndUpdate({ id: analysis.id }, analysis, {
        upsert: true,
        new: true,
      })
        .lean()
        .exec();
    } catch (err) {
      console.warn("MongoDB save error, persisting locally:", err);
    }
  }

  const existingIndex = inMemoryAnalyses.findIndex(
    (item) => item.id === analysis.id
  );
  if (existingIndex >= 0) {
    inMemoryAnalyses[existingIndex] = analysis;
  } else {
    inMemoryAnalyses.unshift(analysis);
  }
  writeStoredAnalyses(inMemoryAnalyses);
  return analysis;
}

export async function deleteAnalysis(id: string): Promise<boolean> {
  let deletedFromMongo = false;
  const db = await connectToDatabase();
  if (db) {
    try {
      const res = await AnalysisModel.deleteOne({ id }).exec();
      deletedFromMongo = (res.deletedCount ?? 0) > 0;
    } catch (err) {
      console.warn("MongoDB delete error:", err);
    }
  }

  const initialLength = inMemoryAnalyses.length;
  inMemoryAnalyses = inMemoryAnalyses.filter((item) => item.id !== id);
  if (inMemoryAnalyses.length !== initialLength) {
    writeStoredAnalyses(inMemoryAnalyses);
    return true;
  }

  return deletedFromMongo;
}
