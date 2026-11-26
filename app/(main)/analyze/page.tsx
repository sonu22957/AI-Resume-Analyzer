import UploadForm from "@/features/analysis/components/UploadForm";
import PageHeader from "@/components/shared/PageHeader";

const features = [
  {
    number: "01",
    title: "ATS Compatibility Score",
    description: "Scan your resume through ATS filters to identify formatting blockers.",
  },
  {
    number: "02",
    title: "Role-Specific Skill Gap Analysis",
    description: "Discover high-demand tools and keywords missing from your profile.",
  },
  {
    number: "03",
    title: "Actionable AI Feedback",
    description: "Get prioritized, bullet-level suggestions to elevate your accomplishments.",
  },
];

export default function AnalyzePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 pb-10">
      <PageHeader
        badge="AI POWERED ANALYSIS"
        title="Resume Analyzer"
        description="Upload your resume in PDF format to receive instant ATS evaluation, keyword matching, and recruiter-level feedback."
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Resume Analyzer" },
        ]}
      />

      <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <UploadForm />
        </div>

        {/* Informational Panel */}
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg">
            <span className="text-3xl">✨</span>
            <h2 className="mt-4 text-xl font-bold">
              Stand Out to Recruiters
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-blue-100">
              Over 75% of resumes are filtered out before reaching a human
              recruiter. HireLens ensures your resume passes automated scans
              with top marks.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 text-sm">
              What You&apos;ll Receive
            </h2>

            <div className="mt-5 space-y-5">
              {features.map((feature) => (
                <div key={feature.number} className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-600">
                    {feature.number}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <p className="text-xs font-bold text-amber-900">
              💡 Pro Tip for Best Results
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-800">
              Paste the target job description to run an exact keyword match.
              This will cross-reference the company&apos;s specific tech stack
              against your skills.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
