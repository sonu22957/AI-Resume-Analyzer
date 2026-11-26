import Link from "next/link";
import Logo from "@/components/shared/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 relative overflow-hidden">
      {/* Background ambient gradient glow circles */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-blue-100/60 via-indigo-50/30 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Top Header */}
      <header className="px-6 py-4 sm:px-12 flex items-center justify-between border-b border-gray-100/80 bg-white/70 backdrop-blur-md">
        <Logo />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-blue-600 transition rounded-lg px-3 py-1.5 hover:bg-gray-100/70"
        >
          <span>←</span> Back to Home
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="w-full max-w-5xl">{children}</div>
      </main>

      {/* Footer */}
      <footer className="py-5 px-6 text-center text-xs text-gray-400 border-t border-gray-100 bg-white/50 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto w-full gap-2">
        <p>© 2026 HireLens. All rights reserved.</p>
        <div className="flex items-center gap-4 text-gray-500 text-[11px]">
          <span className="flex items-center gap-1">🔒 256-bit SSL Secure</span>
          <span>•</span>
          <span>100% Free Forever Tier</span>
          <span>•</span>
          <span>GDPR Compliant</span>
        </div>
      </footer>
    </div>
  );
}
