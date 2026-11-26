import Link from "next/link";
import Logo from "@/components/shared/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white px-4 sm:px-8 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-gray-500">
            Empowering professionals with AI-driven resume scoring, automated ATS
            checks, and role-targeted keyword optimization.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs font-semibold text-gray-600">
          <Link href="/#features" className="hover:text-blue-600 transition">
            Features
          </Link>
          <Link href="/#how-it-works" className="hover:text-blue-600 transition">
            How It Works
          </Link>
          <Link href="/dashboard" className="hover:text-blue-600 transition">
            Dashboard
          </Link>
          <Link href="/analyze" className="hover:text-blue-600 transition">
            Analyze Resume
          </Link>
          <Link href="/login" className="hover:text-blue-600 transition">
            Sign In
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-gray-100 pt-6 text-center text-xs text-gray-400">
        © 2026 HireLens. All rights reserved.
      </div>
    </footer>
  );
}
