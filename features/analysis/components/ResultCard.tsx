"use client";

import type { AnalysisResult } from "@/types";
import Card from "@/components/ui/Card";
import ScoreBadge from "./ScoreBadge";
import SkillChips from "./SkillChips";
import { formatBytes, formatDate } from "@/lib/utils";
import Link from "next/link";

interface ResultCardProps {
  analysis: AnalysisResult;
}

export default function ResultCard({ analysis }: ResultCardProps) {
  const {
    fileName,
    fileSize,
    createdAt,
    targetRole,
    overallScore,
    scoreBreakdown,
    summary,
    strengths,
    weaknesses,
    matchedSkills,
    missingSkills,
    softSkills,
    recommendations,
    atsFeedback,
    keywordDensity,
  } = analysis;

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <Card className="overflow-hidden border-0 bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-200">
              <span className="font-semibold text-blue-400">REPORT ID:</span>
              <span className="font-mono">{analysis.id}</span>
              <span>•</span>
              <span>Analyzed on {formatDate(createdAt)}</span>
              {fileSize > 0 && (
                <>
                  <span>•</span>
                  <span>{formatBytes(fileSize)}</span>
                </>
              )}
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">
              {fileName}
            </h1>

            <p className="mt-2 text-sm text-blue-200">
              Target Position:{" "}
              <span className="font-semibold text-white">
                {targetRole || "General Software Engineer"}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <span>🖨️</span> Print / Save PDF
            </button>

            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 shadow-md"
            >
              <span>+</span> Analyze Another
            </Link>
          </div>
        </div>
      </Card>

      {/* Main Score & Sub-scores Section */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Overall Score Circle Card */}
        <Card className="flex flex-col items-center justify-center p-8 text-center bg-white shadow-sm border-gray-200">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Overall Resume Score
          </p>

          <div className="relative my-6 flex h-40 w-40 items-center justify-center rounded-full border-8 border-blue-50 bg-gradient-to-tr from-blue-50 to-indigo-50 shadow-inner">
            <div className="text-center">
              <span className="text-5xl font-black text-gray-900">
                {overallScore}
              </span>
              <span className="text-2xl font-bold text-gray-400">/100</span>
            </div>
          </div>

          <ScoreBadge score={overallScore} size="lg" />

          <p className="mt-4 text-xs text-gray-500 max-w-xs">
            Calculated across ATS compatibility, content strength, keyword density,
            and formatting standards.
          </p>
        </Card>

        {/* 4 Category Breakdown */}
        <Card className="p-6 lg:col-span-2 bg-white shadow-sm border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">
            Performance Breakdown
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            How your resume scored in each vital recruiting category.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* ATS Score */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-800">
                  ATS Readability
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {scoreBreakdown.atsScore}%
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-500"
                  style={{ width: `${scoreBreakdown.atsScore}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Contact information, parsable fonts & section hierarchy.
              </p>
            </div>

            {/* Content Score */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-800">
                  Content & Action Verbs
                </span>
                <span className="text-sm font-bold text-indigo-600">
                  {scoreBreakdown.contentScore}%
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                  style={{ width: `${scoreBreakdown.contentScore}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Measurable results, strong active verbs & role depth.
              </p>
            </div>

            {/* Skills Score */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-800">
                  Skill Match
                </span>
                <span className="text-sm font-bold text-emerald-600">
                  {scoreBreakdown.skillsScore}%
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                  style={{ width: `${scoreBreakdown.skillsScore}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Alignment with modern industry tools and languages.
              </p>
            </div>

            {/* Formatting Score */}
            <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-800">
                  Structure & Flow
                </span>
                <span className="text-sm font-bold text-purple-600">
                  {scoreBreakdown.formattingScore}%
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-purple-600 transition-all duration-500"
                  style={{ width: `${scoreBreakdown.formattingScore}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Chronological consistency and visual legibility.
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* Summary */}
      <Card className="p-6 border-l-4 border-l-blue-600 bg-white">
        <h2 className="text-base font-bold text-gray-900">
          Executive Recruiter Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          {summary}
        </p>
      </Card>

      {/* Strengths & Weaknesses */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="p-6 bg-white border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-sm font-bold text-emerald-700">
              ✓
            </span>
            <h2 className="text-base font-bold text-gray-900">
              Key Strengths
            </h2>
          </div>
          <ul className="space-y-3">
            {strengths.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm text-gray-700"
              >
                <span className="text-emerald-500 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 bg-white border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-sm font-bold text-amber-700">
              !
            </span>
            <h2 className="text-base font-bold text-gray-900">
              Areas to Improve
            </h2>
          </div>
          <ul className="space-y-3">
            {weaknesses.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm text-gray-700"
              >
                <span className="text-amber-500 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* Skills Gap Analysis */}
      <Card className="p-6 bg-white border-gray-200">
        <div className="mb-4">
          <h2 className="text-base font-bold text-gray-900">
            Skills & Keyword Match
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Verified technical competencies and target role requirements.
          </p>
        </div>

        <SkillChips
          matchedSkills={matchedSkills}
          missingSkills={missingSkills}
          softSkills={softSkills}
        />
      </Card>

      {/* Prioritized Recommendations */}
      <Card className="p-6 bg-white border-gray-200">
        <div className="mb-5">
          <h2 className="text-base font-bold text-gray-900">
            Actionable Recommendations
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Step-by-step improvements prioritized by impact on your interview callbacks.
          </p>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row items-start justify-between gap-4 rounded-xl border border-gray-100 bg-gray-50/50 p-4 transition hover:bg-gray-50"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                  {idx + 1}
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    {rec.category}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {rec.suggestion}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${
                  rec.priority === "high"
                    ? "bg-rose-100 text-rose-700"
                    : rec.priority === "medium"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-blue-100 text-blue-700"
                }`}
              >
                {rec.priority} Priority
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* ATS Compliance Checklist */}
      <Card className="p-6 bg-white border-gray-200">
        <div className="mb-5">
          <h2 className="text-base font-bold text-gray-900">
            Applicant Tracking System (ATS) Checklist
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Verifying your file structure against modern automated candidate screening systems.
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {atsFeedback.map((check, idx) => (
            <div key={idx} className="flex items-center justify-between py-3.5">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    check.status === "pass"
                      ? "bg-emerald-100 text-emerald-700"
                      : check.status === "warning"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {check.status === "pass"
                    ? "✓"
                    : check.status === "warning"
                      ? "!"
                      : "✕"}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-gray-800">
                    {check.check}
                  </h4>
                  <p className="text-xs text-gray-500">{check.detail}</p>
                </div>
              </div>

              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  check.status === "pass"
                    ? "text-emerald-600"
                    : check.status === "warning"
                      ? "text-amber-600"
                      : "text-rose-600"
                }`}
              >
                {check.status}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Keyword Frequency */}
      {keywordDensity.length > 0 && (
        <Card className="p-6 bg-white border-gray-200">
          <h2 className="text-base font-bold text-gray-900">
            Top Keyword Frequency
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Frequency of role-related keywords found in your resume.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            {keywordDensity.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs"
              >
                <span className="font-semibold text-gray-800">
                  {item.keyword}
                </span>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 font-bold text-blue-700">
                  {item.count}x
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
