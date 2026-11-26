"use client";

import { useState } from "react";
import Link from "next/link";
import type { AnalysisResult } from "@/types";
import Card from "@/components/ui/Card";
import ScoreBadge from "@/features/analysis/components/ScoreBadge";
import EmptyState from "@/components/shared/EmptyState";
import { formatDate } from "@/lib/utils";

interface HistoryListProps {
  initialAnalyses: AnalysisResult[];
}

export default function HistoryList({ initialAnalyses }: HistoryListProps) {
  const [analyses, setAnalyses] = useState<AnalysisResult[]>(initialAnalyses);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this analysis report?")) return;

    setIsDeleting(id);
    try {
      const res = await fetch(`/api/analyses/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setAnalyses((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete analysis", err);
    } finally {
      setIsDeleting(null);
    }
  };

  const filtered = analyses.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.fileName.toLowerCase().includes(q) ||
      (item.targetRole && item.targetRole.toLowerCase().includes(q))
    );
  });

  if (analyses.length === 0) {
    return (
      <EmptyState
        title="No analysis history yet"
        description="Upload and analyze your first resume to see comprehensive reports and track your career progress."
        actionLabel="Analyze Resume Now"
        actionHref="/analyze"
        icon="📄"
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search by file name or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 pl-10 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
          <span className="absolute left-3.5 top-2.5 text-gray-400">🔍</span>
        </div>

        <Link
          href="/analyze"
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition"
        >
          + New Analysis
        </Link>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-8 text-center bg-white border-gray-200">
          <p className="text-gray-500 text-sm">
            No analyses match &quot;{searchQuery}&quot;. Try adjusting your search query.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className="p-5 sm:p-6 bg-white border-gray-200 hover:border-blue-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                  📄
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-gray-900 text-base">
                    {item.fileName}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                    <span className="font-medium text-blue-600">
                      {item.targetRole || "General"}
                    </span>
                    <span>•</span>
                    <span>{formatDate(item.createdAt)}</span>
                    <span>•</span>
                    <span>{item.matchedSkills.length} skills matched</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0">
                <ScoreBadge score={item.overallScore} size="md" />

                <div className="flex items-center gap-2">
                  <Link
                    href={`/results/${item.id}`}
                    className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition"
                  >
                    View Report →
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    disabled={isDeleting === item.id}
                    title="Delete report"
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-rose-50 hover:text-rose-600 transition"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
