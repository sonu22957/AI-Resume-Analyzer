"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/shared/PageHeader";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [targetRole, setTargetRole] = useState("Full Stack Developer");
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      if (apiKey) localStorage.setItem("hirelens_custom_api_key", apiKey);
      localStorage.setItem("hirelens_default_role", targetRole);
    }
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <PageHeader
        title="Settings & Preferences"
        description="Manage your account profile, preferences, and custom AI provider settings."
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Settings" },
        ]}
      />

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Details Card */}
        <Card className="p-6 bg-white border-gray-200">
          <h2 className="text-base font-bold text-gray-900">
            Account Profile
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Your personal information and subscription status.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                defaultValue="Alex Morgan"
                disabled
                className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2 text-sm text-gray-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                defaultValue="alex.morgan@example.com"
                disabled
                className="mt-1 w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2 text-sm text-gray-600"
              />
            </div>
          </div>
        </Card>

        {/* AI & Career Preferences */}
        <Card className="p-6 bg-white border-gray-200">
          <h2 className="text-base font-bold text-gray-900">
            Analysis Preferences
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Configure your default target job title and analysis sensitivity.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700">
                Default Target Job Title
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">
                Custom OpenAI API Key (Optional)
              </label>
              <input
                type="password"
                placeholder="sk-..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <p className="mt-1 text-xs text-gray-400">
                Leave blank to use the built-in fast heuristic AI analyzer engine.
              </p>
            </div>
          </div>
        </Card>

        {savedMessage && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800">
            ✓ Settings updated successfully!
          </div>
        )}

        <Button type="submit">Save Changes</Button>
      </form>
    </div>
  );
}
