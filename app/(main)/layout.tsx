"use client";

import { useState, useSyncExternalStore, Suspense } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Logo from "@/components/shared/Logo";

interface CurrentUser {
  name: string;
  email: string;
  plan?: string;
}

const DEFAULT_USER: CurrentUser = {
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  plan: "PRO Plan",
};

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getClientSnapshot(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem("hirelens_user") || "";
  } catch {
    return "";
  }
}

function getServerSnapshot(): string {
  return "";
}

function useCurrentUser(): CurrentUser {
  const rawUser = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!rawUser) return DEFAULT_USER;
  try {
    const parsed = JSON.parse(rawUser);
    return {
      name: parsed.name || DEFAULT_USER.name,
      email: parsed.email || DEFAULT_USER.email,
      plan: parsed.plan || DEFAULT_USER.plan,
    };
  } catch {
    return DEFAULT_USER;
  }
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const user = useCurrentUser();

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("hirelens_user");
      // Trigger storage event so store updates
      window.dispatchEvent(new Event("storage"));
    }
    router.push("/login");
  };

  const initial = user.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col z-30">
        <Sidebar />
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-2xl lg:hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <Logo />
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="p-1 rounded text-gray-500 hover:bg-gray-100"
            >
              ✕
            </button>
          </div>
          <div onClick={() => setMobileSidebarOpen(false)}>
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col lg:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white/95 px-4 sm:px-8 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Open sidebar"
            >
              ☰
            </button>
            <div className="lg:hidden">
              <Logo />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/analyze"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700 transition"
            >
              <span>+</span> Analyze Resume
            </Link>

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2.5 rounded-full border border-gray-200 bg-gray-50 py-1 pl-2 pr-3 hover:bg-gray-100 transition"
              >
                <div
                  suppressHydrationWarning
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white"
                >
                  {initial}
                </div>
                <div className="hidden sm:block text-left">
                  <p
                    suppressHydrationWarning
                    className="text-xs font-bold text-gray-800 leading-tight"
                  >
                    {user.name}
                  </p>
                  <p
                    suppressHydrationWarning
                    className="text-[10px] text-emerald-600 font-semibold leading-tight"
                  >
                    {user.plan}
                  </p>
                </div>
                <span className="text-gray-400 text-xs ml-1">▼</span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white p-2 shadow-xl border border-gray-100 z-50">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p
                      suppressHydrationWarning
                      className="text-xs font-bold text-gray-900 truncate"
                    >
                      {user.name}
                    </p>
                    <p
                      suppressHydrationWarning
                      className="text-[11px] text-gray-400 truncate"
                    >
                      {user.email}
                    </p>
                  </div>

                  <Link
                    href="/settings"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 transition"
                  >
                    <span>⚙</span> Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition text-left"
                  >
                    <span>🚪</span> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content with Suspense Boundary */}
        <main className="flex-1 p-4 sm:p-8">
          <Suspense
            fallback={
              <div className="p-8 text-center text-xs text-gray-400">
                Loading workspace...
              </div>
            }
          >
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  );
}
