"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/shared/Logo";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/#features" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Dashboard", href: "/dashboard" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 py-3.5">
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-600 transition hover:text-blue-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Sign In
          </Link>

          <Link
            href="/analyze"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
          >
            Analyze Resume Free →
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <span className="text-xl">✕</span> : <span className="text-xl">☰</span>}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-semibold text-gray-700 hover:text-blue-600"
              >
                {link.name}
              </Link>
            ))}

            <div className="border-t border-gray-100 pt-3 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="rounded-lg py-2 text-sm font-semibold text-gray-700 text-center hover:bg-gray-50"
              >
                Sign In
              </Link>

              <Link
                href="/analyze"
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-blue-600 py-2.5 text-center text-sm font-bold text-white hover:bg-blue-700"
              >
                Analyze Resume Free →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
