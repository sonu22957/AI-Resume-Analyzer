import { Suspense } from "react";
import { connection } from "next/server";
import { getAnalysisById } from "@/lib/db";
import ResultCard from "@/features/analysis/components/ResultCard";
import EmptyState from "@/components/shared/EmptyState";
import Spinner from "@/components/ui/Spinner";
import Link from "next/link";

async function ResultContent({ idPromise }: { idPromise: Promise<string> }) {
  await connection();
  const id = await idPromise;
  const analysis = await getAnalysisById(id);

  if (!analysis) {
    return (
      <div className="mx-auto max-w-4xl py-12">
        <EmptyState
          title="Analysis Report Not Found"
          description="The report you are looking for may have been removed or does not exist."
          actionLabel="Analyze New Resume"
          actionHref="/analyze"
          icon="🔍"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Link href="/dashboard" className="hover:text-blue-600 transition">
          Dashboard
        </Link>
        <span>/</span>
        <Link href="/history" className="hover:text-blue-600 transition">
          History
        </Link>
        <span>/</span>
        <span className="font-semibold text-gray-800">
          Report {analysis.id}
        </span>
      </div>

      <ResultCard analysis={analysis} />
    </div>
  );
}

export default function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const idPromise = params.then((p) => p.id);

  return (
    <div className="mx-auto max-w-6xl">
      <Suspense
        fallback={
          <div className="flex items-center justify-center p-16">
            <Spinner size="large" label="Loading analysis report..." />
          </div>
        }
      >
        <ResultContent idPromise={idPromise} />
      </Suspense>
    </div>
  );
}
