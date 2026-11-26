import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HireLens - AI Resume Analyzer",
  description:
    "Analyze your resume, discover skill gaps, and improve your career opportunities with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}