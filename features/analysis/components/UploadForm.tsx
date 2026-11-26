"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { useAnalyze } from "../hooks/useAnalyze";
import { formatBytes } from "@/lib/utils";

const TARGET_ROLE_OPTIONS = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Software Engineer",
  "Data Scientist",
  "DevOps Engineer",
  "Mobile Developer (React Native / iOS / Android)",
];

export default function UploadForm() {
  const router = useRouter();
  const { analyze, isLoading, progressStep, error: apiError } = useAnalyze();

  const [file, setFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState("Full Stack Developer");
  const [jobDescription, setJobDescription] = useState("");
  const [showJdInput, setShowJdInput] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  const validateAndSetFile = (selectedFile: File | undefined) => {
    setValidationError("");
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setValidationError("Only PDF files are supported. Please upload a PDF resume.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setValidationError("File size exceeds 5 MB. Please upload a smaller file.");
      return;
    }

    setFile(selectedFile);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    validateAndSetFile(selected);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = e.dataTransfer.files?.[0];
    validateAndSetFile(dropped);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setValidationError("Please select or drop your resume PDF first.");
      return;
    }

    const res = await analyze(file, targetRole, jobDescription);
    if (res && res.id) {
      router.push(`/results/${res.id}`);
    }
  };

  const loadSampleResume = () => {
    // Create a mock File representing a real PDF for immediate testing
    const sampleBlob = new Blob(
      [
        "%PDF-1.4\n1 0 obj<<>>endobj\nBT /F1 12 Tf (Alex Morgan Software Engineer Experience React TypeScript Node.js Education BS Computer Science) Tj ET\n%%EOF",
      ],
      { type: "application/pdf" }
    );
    const sampleFile = new File([sampleBlob], "Sample_Engineer_Resume.pdf", {
      type: "application/pdf",
    });
    setFile(sampleFile);
    setValidationError("");
  };

  return (
    <Card className="mx-auto max-w-2xl p-6 sm:p-8 bg-white border-gray-200 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
            📄
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Upload Your Resume
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Get instant AI score, skill gap analysis, and ATS optimization tips.
          </p>
        </div>

        {/* Drag and Drop Zone */}
        <label
          htmlFor="resume"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
            isDragOver
              ? "border-blue-600 bg-blue-50"
              : "border-gray-300 bg-gray-50/70 hover:border-blue-400 hover:bg-blue-50/50"
          }`}
        >
          <span className="text-4xl">☁️</span>
          <span className="mt-3 font-semibold text-gray-800">
            Click to browse or drag & drop your resume here
          </span>
          <span className="mt-1 text-xs text-gray-500">
            PDF format only (Up to 5 MB)
          </span>

          <input
            id="resume"
            name="resume"
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            disabled={isLoading}
          />
        </label>

        {/* Selected File Preview */}
        {file && (
          <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl">📑</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-900">
                  {file.name}
                </p>
                <p className="text-xs text-gray-500">{formatBytes(file.size)}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFile(null)}
              disabled={isLoading}
              className="ml-3 shrink-0 text-xs font-semibold text-rose-600 hover:text-rose-700"
            >
              Remove
            </button>
          </div>
        )}

        {/* Or load sample */}
        {!file && (
          <div className="text-center">
            <button
              type="button"
              onClick={loadSampleResume}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              ⚡ Don&apos;t have a file ready? Load a sample resume
            </button>
          </div>
        )}

        {/* Target Job Role Select */}
        <div>
          <label
            htmlFor="targetRole"
            className="mb-1 block text-sm font-semibold text-gray-700"
          >
            Target Job Role
          </label>
          <select
            id="targetRole"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            {TARGET_ROLE_OPTIONS.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-400">
            We tailor skill-gap detection and recommendations to this target role.
          </p>
        </div>

        {/* Optional Job Description Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowJdInput(!showJdInput)}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>{showJdInput ? "−" : "+"}</span>
            <span>
              {showJdInput
                ? "Hide Target Job Description"
                : "Add Target Job Description (Optional)"}
            </span>
          </button>

          {showJdInput && (
            <div className="mt-3">
              <textarea
                rows={4}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description or required qualifications to check exact keyword match..."
                disabled={isLoading}
                className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          )}
        </div>

        {/* Error message */}
        {(validationError || apiError) && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700">
            {validationError || apiError}
          </div>
        )}

        {/* Progress State or Submit Button */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-blue-50 p-6 text-center space-y-3">
            <Spinner size="medium" label="" />
            <p className="text-sm font-semibold text-blue-800">
              {progressStep || "Analyzing your resume with AI..."}
            </p>
            <p className="text-xs text-blue-600">
              This usually takes 2-4 seconds.
            </p>
          </div>
        ) : (
          <Button
            type="submit"
            disabled={!file}
            className="w-full py-3 text-base font-bold shadow-md hover:shadow-lg transition-all"
          >
            Analyze Resume Now →
          </Button>
        )}
      </form>
    </Card>
  );
}
