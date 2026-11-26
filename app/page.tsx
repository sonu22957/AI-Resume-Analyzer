import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";

const features = [
  {
    icon: "🎯",
    title: "ATS Compatibility Scan",
    description:
      "Detect unreadable multi-column layouts, missing standard section headers, and formatting pitfalls before recruiters do.",
  },
  {
    icon: "⚡",
    title: "Skill Gap & Keyword Detection",
    description:
      "Cross-reference your resume against top industry skills and target job descriptions to identify missing keywords.",
  },
  {
    icon: "📈",
    title: "Action-Oriented Scoring",
    description:
      "Evaluate your bullet points for strong active verbs, quantifiable metrics, and impact formulas that grab attention.",
  },
  {
    icon: "🔍",
    title: "Role-Specific Insights",
    description:
      "Tailor your evaluation to Frontend, Backend, Full Stack, DevOps, or Data Science to get hyper-relevant recommendations.",
  },
];

const steps = [
  {
    step: "01",
    title: "Upload Your PDF Resume",
    description:
      "Simply drag and drop your current PDF resume. We parse and scan text safely in seconds.",
  },
  {
    step: "02",
    title: "Instant AI Evaluation",
    description:
      "Our analyzer checks your resume against ATS criteria, keyword density, and hiring standards.",
  },
  {
    step: "03",
    title: "Get Actionable Fixes",
    description:
      "Receive prioritized recommendations to optimize your content, boost your score, and win interviews.",
  },
];

const faqs = [
  {
    q: "How does HireLens score my resume?",
    a: "HireLens analyzes four core dimensions: ATS Parsability (file readability & headers), Content Impact (action verbs & quantified outcomes), Technical Skill Match (comparison against target roles), and Structural Consistency.",
  },
  {
    q: "What file formats are accepted?",
    a: "Currently, HireLens accepts standard PDF files up to 5 MB, which is the industry standard format requested by recruiters and modern ATS systems.",
  },
  {
    q: "Is my personal data safe?",
    a: "Yes. Your resume data is parsed securely and processed purely to generate your evaluation report. We do not sell or share your personal information.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 shadow-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                <span>Next-Gen AI Resume Analyzer</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-gray-900 tracking-tight leading-tight">
                Land 3x More Interviews With{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  AI-Powered
                </span>{" "}
                Resume Scoring
              </h1>

              <p className="mt-6 text-base sm:text-lg text-gray-600 leading-relaxed">
                75% of resumes are rejected by ATS filters before reaching human
                eyes. HireLens audits your resume for ATS compliance, skill gaps,
                and impact metrics so you stand out immediately.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/analyze"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/30"
                >
                  Analyze Resume Free →
                </Link>

                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-7 py-3.5 text-base font-semibold text-gray-700 transition hover:bg-gray-50 hover:border-gray-400"
                >
                  View Workspace Dashboard
                </Link>
              </div>

              <div className="mt-8 flex items-center justify-center gap-6 text-xs text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">✓</span> No credit card required
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">✓</span> Instant ATS check
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">✓</span> 100% Free demo
                </span>
              </div>
            </div>

            {/* Interactive Preview Card Showcase */}
            <div className="mt-14 max-w-4xl mx-auto rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                    Live Analysis Demo
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-1">
                    Senior Fullstack Engineer Resume.pdf
                  </h3>
                  <p className="text-xs text-gray-400">
                    Target Role: Full Stack Developer
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 px-4 py-2 text-right">
                    <p className="text-2xl font-black text-blue-600">85/100</p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      Overall Score
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-xs font-semibold text-gray-500">ATS Readability</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">92%</p>
                  <p className="mt-1 text-[11px] text-emerald-600 font-medium">✓ Clean parsable structure</p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-xs font-semibold text-gray-500">Skills Identified</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">14 Verified</p>
                  <p className="mt-1 text-[11px] text-blue-600 font-medium">React, TypeScript, Node.js...</p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-xs font-semibold text-gray-500">Improvement Areas</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">3 Priority Fixes</p>
                  <p className="mt-1 text-[11px] text-amber-600 font-medium">+ Add unit testing keywords</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-gray-50/70 border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                Features
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Everything You Need to Beat the ATS
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Built specifically for modern hiring standards to give job seekers an edge.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((item, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-white border-gray-200 hover:border-blue-300 transition-all shadow-sm hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl mb-5">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                Process
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                How HireLens Works
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Three simple steps to transform your resume into an interview magnet.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((st) => (
                <div
                  key={st.step}
                  className="relative rounded-2xl border border-gray-200 bg-gray-50/50 p-8 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white shadow-md shadow-blue-500/20">
                    {st.step}
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-gray-900">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50/60 border-t border-gray-100">
          <div className="mx-auto max-w-4xl px-4 sm:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                FAQ
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <Card key={idx} className="p-6 bg-white border-gray-200">
                  <h3 className="text-base font-bold text-gray-900">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">
                    {faq.a}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Ready to Upgrade Your Resume Today?
            </h2>
            <p className="mt-3 text-sm text-blue-100 max-w-xl mx-auto">
              Get detailed feedback on your resume in seconds. Join thousands of
              candidates optimizing their career materials with HireLens.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/analyze"
                className="inline-flex rounded-xl bg-white px-8 py-3.5 text-base font-bold text-blue-700 shadow-xl transition hover:bg-blue-50"
              >
                Start Free Analysis Now →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
