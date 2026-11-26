"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/shared/Logo";

const sidebarLinks = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: "⌂",
  },
  {
    title: "Resume Analyzer",
    href: "/analyze",
    icon: "📄",
  },
  {
    title: "Analysis History",
    href: "/history",
    icon: "◷",
  },
  {
    title: "Settings",
    href: "/settings",
    icon: "⚙",
  },
];

function SidebarContent() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white shadow-sm">
      {/* Sidebar Header */}
      <div className="border-b border-gray-100 p-6">
        <Logo />
        <p className="mt-2 text-xs text-gray-400">
          Career Enhancement Suite
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 p-4">
        <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        {sidebarLinks.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href !== "/dashboard" && pathname.startsWith(link.href));

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-blue-50 text-blue-700 shadow-sm"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <span className="text-base">{link.icon}</span>
              {link.title}
            </Link>
          );
        })}
      </nav>

      {/* Pro Plan Feature Card */}
      <div className="m-4 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-indigo-700 p-5 text-white shadow-lg">
        <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
          Active Plan
        </span>

        <h3 className="mt-2 text-sm font-bold">
          HireLens Pro
        </h3>

        <p className="mt-1 text-xs text-blue-100 leading-relaxed">
          Unlimited AI evaluations & deep ATS keyword scans.
        </p>
      </div>

      {/* Sidebar Footer */}
      <div className="border-t border-gray-100 p-4">
        <Link
          href="/"
          className="text-center block text-xs text-gray-400 hover:text-blue-600 transition"
        >
          ← Return to Home
        </Link>
      </div>
    </aside>
  );
}

export default function Sidebar() {
  return (
    <Suspense
      fallback={
        <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white" />
      }
    >
      <SidebarContent />
    </Suspense>
  );
}
