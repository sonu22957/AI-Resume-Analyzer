"use client";

import { useState } from "react";

interface SkillChipsProps {
  matchedSkills: string[];
  missingSkills?: string[];
  softSkills?: string[];
}

export default function SkillChips({
  matchedSkills,
  missingSkills = [],
  softSkills = [],
}: SkillChipsProps) {
  const [activeTab, setActiveTab] = useState<"all" | "matched" | "missing">(
    "all"
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2 border-b border-gray-100 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab("all")}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            activeTab === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All Skills ({matchedSkills.length + missingSkills.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("matched")}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
            activeTab === "matched"
              ? "bg-emerald-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          ✓ Matched ({matchedSkills.length})
        </button>
        {missingSkills.length > 0 && (
          <button
            type="button"
            onClick={() => setActiveTab("missing")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === "missing"
                ? "bg-amber-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            ! Missing ({missingSkills.length})
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {(activeTab === "all" || activeTab === "matched") &&
          matchedSkills.map((skill) => (
            <span
              key={`match-${skill}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
            >
              <span className="text-emerald-500">✓</span> {skill}
            </span>
          ))}

        {(activeTab === "all" || activeTab === "missing") &&
          missingSkills.map((skill) => (
            <span
              key={`miss-${skill}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800"
            >
              <span className="text-amber-500">+</span> {skill}
            </span>
          ))}
      </div>

      {softSkills.length > 0 && activeTab === "all" && (
        <div className="mt-4 pt-3">
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
            Soft Skills & Methodologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={`soft-${skill}`}
                className="inline-flex items-center rounded-lg border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
