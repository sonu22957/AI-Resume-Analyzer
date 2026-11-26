"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ROLE_PILLS = [
  "Frontend",
  "Backend",
  "Full Stack",
  "Software Eng",
  "Data Science",
  "Fresher/Student",
];

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("Full Stack");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Compute password criteria
  const hasMinLength = password.length >= 6;
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialOrUpper = /[^A-Za-z0-9]/.test(password) || /[A-Z]/.test(password);

  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: "Empty", color: "bg-gray-200" };
    let score = 0;
    if (hasMinLength) score += 1;
    if (password.length >= 10) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecialOrUpper) score += 1;

    if (score <= 1) return { score: 1, label: "Weak", color: "bg-rose-500", text: "text-rose-600" };
    if (score <= 2) return { score: 2, label: "Fair", color: "bg-amber-500", text: "text-amber-600" };
    if (score <= 3) return { score: 3, label: "Good", color: "bg-blue-500", text: "text-blue-600" };
    return { score: 4, label: "Strong", color: "bg-emerald-500", text: "text-emerald-600" };
  };

  const strength = getPasswordStrength();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please complete all required fields.");
      return;
    }

    if (!hasMinLength) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (!agreed) {
      setError("Please agree to the Terms of Service to create your account.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to create account.");
      }

      setSuccess("Account created successfully! Welcome to HireLens.");
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "hirelens_user",
          JSON.stringify({
            ...data.user,
            targetRole: selectedRole,
          })
        );
      }

      setTimeout(() => {
        router.push("/dashboard");
      }, 600);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Registration failed. Try again."
      );
      setIsLoading(false);
    }
  };

  const handleSocialMock = (provider: string) => {
    setError("");
    setSuccess(`Signing in with ${provider}...`);
    setIsLoading(true);
    setTimeout(() => {
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "hirelens_user",
          JSON.stringify({
            id: `user-${provider.toLowerCase()}`,
            name: `${provider} User`,
            email: `user@${provider.toLowerCase()}.com`,
            plan: "PRO Plan",
          })
        );
      }
      router.push("/dashboard");
    }, 600);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-2xl grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
      {/* Left Brand Showcase Column */}
      <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-blue-200 backdrop-blur-md mb-6 border border-white/10">
            <span>🚀</span> 100% Free Career Intelligence
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
            Land 3x more interviews with AI-tuned resumes.
          </h2>

          <p className="mt-3 text-xs leading-relaxed text-blue-200/90">
            Over 75% of resumes fail ATS scanners. HireLens audits your resume
            for keywords, action verbs, and formatting so you stand out.
          </p>

          {/* Interactive Live ATS Preview Card */}
          <div className="mt-6 rounded-2xl bg-white/10 p-5 backdrop-blur-md border border-white/10 shadow-lg space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Live ATS Match Score
              </span>
              <span className="rounded-full bg-emerald-400/20 border border-emerald-400/40 px-2.5 py-0.5 text-xs font-extrabold text-emerald-300">
                94 / 100
              </span>
            </div>

            {/* Score bars */}
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[11px] text-blue-100 font-medium mb-1">
                  <span>ATS Readability & Sections</span>
                  <span className="text-emerald-300 font-bold">96%</span>
                </div>
                <div className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 w-[96%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-blue-100 font-medium mb-1">
                  <span>Target Role Keyword Match</span>
                  <span className="text-blue-300 font-bold">92%</span>
                </div>
                <div className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-400 w-[92%]" />
                </div>
              </div>
            </div>

            {/* Skills chips */}
            <div className="pt-2 border-t border-white/10 flex flex-wrap gap-1.5 text-[10px]">
              <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-emerald-300 font-medium">✓ React 19</span>
              <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-emerald-300 font-medium">✓ TypeScript</span>
              <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-emerald-300 font-medium">✓ Next.js</span>
              <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-emerald-300 font-medium">✓ Node.js</span>
              <span className="rounded-md bg-amber-400/20 px-2 py-0.5 text-amber-300 font-medium">+ Docker</span>
            </div>
          </div>
        </div>

        {/* Bottom Social Proof Pill */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-blue-200">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">★★★★★</span>
            <span className="text-[11px]">4.9/5 by 12,000+ engineers</span>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-blue-200 font-semibold">
            ⚡ Instant Scan
          </span>
        </div>
      </div>

      {/* Right Form Column */}
      <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-white">
        <div className="max-w-md mx-auto w-full">
          {/* Header */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 mb-2">
              <span>🎉</span> Free Lifetime Tier
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Create your account
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-gray-500">
              Get comprehensive AI resume analysis and ATS readiness scores.
            </p>
          </div>

          {/* Social Sign Up Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              type="button"
              onClick={() => handleSocialMock("Google")}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-2.5 px-3 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm transition"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialMock("GitHub")}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-2.5 px-3 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm transition"
            >
              <svg className="h-4 w-4 fill-current text-gray-900" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </button>
          </div>

          <div className="relative my-4 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <span className="relative bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
              Or Register With Email
            </span>
          </div>

          {/* Alerts */}
          {error && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700 animate-fadeIn">
              <span className="text-rose-500 font-bold">✕</span>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 animate-fadeIn">
              <span className="text-emerald-500 font-bold">✓</span>
              <span>{success}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Full Name
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Sonu Pandit"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                  className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"
                    />
                  </svg>
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="sonu@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>
            </div>

            {/* Target Role Selector Pills */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Target Role
              </label>
              <div className="flex flex-wrap gap-1.5">
                {ROLE_PILLS.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      selectedRole === role
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-xs font-medium text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {/* Dynamic 4-Segment Strength Indicator */}
              {password && (
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-gray-500">Security strength:</span>
                    <span className={`font-bold ${strength.text}`}>
                      {strength.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    <div
                      className={`h-1.5 rounded-full ${
                        strength.score >= 1 ? strength.color : "bg-gray-100"
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${
                        strength.score >= 2 ? strength.color : "bg-gray-100"
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${
                        strength.score >= 3 ? strength.color : "bg-gray-100"
                      }`}
                    />
                    <div
                      className={`h-1.5 rounded-full ${
                        strength.score >= 4 ? strength.color : "bg-gray-100"
                      }`}
                    />
                  </div>

                  {/* Requirements checklist */}
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 pt-0.5">
                    <span
                      className={`flex items-center gap-1 ${
                        hasMinLength ? "text-emerald-600 font-bold" : "text-gray-400"
                      }`}
                    >
                      <span>{hasMinLength ? "✓" : "○"}</span> 6+ chars
                    </span>
                    <span
                      className={`flex items-center gap-1 ${
                        hasNumber ? "text-emerald-600 font-bold" : "text-gray-400"
                      }`}
                    >
                      <span>{hasNumber ? "✓" : "○"}</span> 1 number
                    </span>
                    <span
                      className={`flex items-center gap-1 ${
                        hasSpecialOrUpper ? "text-emerald-600 font-bold" : "text-gray-400"
                      }`}
                    >
                      <span>{hasSpecialOrUpper ? "✓" : "○"}</span> symbol/caps
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-start text-xs pt-1">
              <label className="flex items-start gap-2.5 text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="leading-tight text-gray-500">
                  I agree to the{" "}
                  <a href="#" className="font-semibold text-blue-600 hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="font-semibold text-blue-600 hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 hover:from-blue-700 hover:to-indigo-800 hover:shadow-xl hover:shadow-blue-500/30 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Free Account →</span>
              )}
            </button>
          </form>

          {/* Bottom Switch Link */}
          <div className="mt-6 text-center text-xs text-gray-500 border-t border-gray-100 pt-4">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-blue-600 hover:text-blue-700 hover:underline transition"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
