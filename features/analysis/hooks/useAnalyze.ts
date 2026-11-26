"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/types";

export function useAnalyze() {
  const [isLoading, setIsLoading] = useState(false);
  const [progressStep, setProgressStep] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyze = async (
    file: File,
    targetRole?: string,
    jobDescription?: string
  ): Promise<AnalysisResult | null> => {
    setIsLoading(true);
    setError(null);
    setProgressStep("Uploading resume...");

    try {
      const formData = new FormData();
      formData.append("resume", file);
      if (targetRole) formData.append("targetRole", targetRole);
      if (jobDescription) formData.append("jobDescription", jobDescription);

      const stepTimer1 = setTimeout(() => {
        setProgressStep("Extracting text and scanning ATS structure...");
      }, 700);

      const stepTimer2 = setTimeout(() => {
        setProgressStep("Evaluating skill keywords & generating AI insights...");
      }, 1600);

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Failed to analyze resume.");
      }

      setProgressStep("Finalizing analysis report...");
      setResult(json.data);
      return json.data;
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    analyze,
    isLoading,
    progressStep,
    error,
    result,
  };
}
