import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import Card from "@/components/ui/Card";
import ScoreBadge from "@/features/analysis/components/ScoreBadge";
import PageHeader from "@/components/shared/PageHeader";
import Spinner from "@/components/ui/Spinner";
import { getAnalyses } from "@/lib/db";
import { formatDate } from "@/lib/utils";

async function DashboardContent() {
  await connection();
  const analyses = await getAnalyses();

  const totalAnalyses = analyses.length;
  const avgScore =
    totalAnalyses > 0
      ? Math.round(
          analyses.reduce((acc, curr) => acc + curr.overallScore, 0) /
            totalAnalyses
        )
      : 0;

  const totalSkillsMatched = analyses.reduce(
    (acc, curr) => acc + (curr.matchedSkills?.length || 0),
    0
  );

  const totalRecommendations = analyses.reduce(
    (acc, curr) => acc + (curr.recommendations?.length || 0),
    0
  );

  const stats = [
    {
      title: "Total Analyses",
      value: totalAnalyses.toString(),
      description: "Resumes analyzed",
      icon: "📄",
    },
    {
      title: "Average Score",
      value: totalAnalyses > 0 ? `${avgScore}%` : "N/A",
      description: "Across all submissions",
      icon: "📊",
    },
    {
      title: "Skills Identified",
      value: totalSkillsMatched.toString(),
      description: "Technical competencies",
      icon: "🎯",
    },
    {
      title: "Improvements",
      value: totalRecommendations.toString(),
      description: "Actionable suggestions",
      icon: "🚀",
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here is an overview of your resume evaluations and interview readiness."
        action={
          <Link
            href="/analyze"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 shadow-sm"
          >
            + Analyze Resume
          </Link>
        }
      />

      {/* Stats Grid */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="p-5 bg-white border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
                  {stat.value}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  {stat.description}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </section>

      {/* Main Grid */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Analyses Card */}
        <Card className="p-6 lg:col-span-2 bg-white border-gray-200">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Recent Analyses
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Your latest resume analysis reports and scores.
              </p>
            </div>

            <Link
              href="/history"
              className="text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              View All History →
            </Link>
          </div>

          {analyses.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-200 p-8 text-center">
              <p className="text-sm text-gray-500">
                No analyses created yet. Upload a resume to get your score!
              </p>
              <Link
                href="/analyze"
                className="mt-3 inline-flex text-xs font-bold text-blue-600 hover:underline"
              >
                Start your first analysis
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {analyses.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50/50 p-4 transition hover:bg-gray-50 hover:border-gray-200"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/results/${item.id}`}
                      className="font-semibold text-gray-900 text-sm hover:text-blue-600 transition truncate block"
                    >
                      {item.fileName}
                    </Link>
                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                      <span className="font-medium text-blue-600">
                        {item.targetRole || "Software Engineer"}
                      </span>
                      <span>•</span>
                      <span>{formatDate(item.createdAt)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <ScoreBadge score={item.overallScore} size="sm" />
                    <Link
                      href={`/results/${item.id}`}
                      className="rounded-lg bg-white border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:text-blue-600 transition"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Quick Actions & Pro Tips */}
        <div className="space-y-6">
          <Card className="p-6 bg-white border-gray-200">
            <h2 className="text-base font-bold text-gray-900">Quick Actions</h2>
            <p className="mt-1 text-xs text-gray-500">
              Tools to enhance your job search
            </p>

            <div className="mt-5 space-y-3">
              <Link
                href="/analyze"
                className="flex items-center gap-3 rounded-xl border border-gray-100 p-3.5 transition hover:border-blue-300 hover:bg-blue-50/50"
              >
                <span className="text-2xl">📄</span>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    Analyze Resume
                  </h3>
                  <p className="text-xs text-gray-500">
                    Upload new PDF for AI feedback
                  </p>
                </div>
              </Link>

              <Link
                href="/history"
                className="flex items-center gap-3 rounded-xl border border-gray-100 p-3.5 transition hover:border-blue-300 hover:bg-blue-50/50"
              >
                <span className="text-2xl">📊</span>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    Analysis History
                  </h3>
                  <p className="text-xs text-gray-500">
                    Compare past versions
                  </p>
                </div>
              </Link>
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
            <h3 className="text-sm font-bold text-blue-900">
              💡 ATS Pro Tip
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-blue-800">
              Standard ATS parsers favor simple reverse-chronological layouts
              without complex multi-column tables, graphics, or text embedded
              inside images.
            </p>
          </Card>
        </div>
      </section>

      {/* Call to Action Banner */}
      <Card className="overflow-hidden border-0 bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-lg">
        <div className="max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-extrabold">
            Ready to boost your interview callback rate?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-blue-100">
            Upload your updated resume to receive role-tailored ATS keyword
            targeting, metric improvement suggestions, and recruiter insights.
          </p>
          <Link
            href="/analyze"
            className="mt-5 inline-flex rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50 shadow"
          >
            Start New Analysis →
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <Suspense
        fallback={
          <div className="flex items-center justify-center p-16">
            <Spinner size="large" label="Loading dashboard data..." />
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
