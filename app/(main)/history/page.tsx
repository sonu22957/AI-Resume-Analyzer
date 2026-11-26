import { Suspense } from "react";
import { connection } from "next/server";
import { getAnalyses } from "@/lib/db";
import HistoryList from "@/features/history/components/HistoryList";
import PageHeader from "@/components/shared/PageHeader";
import Spinner from "@/components/ui/Spinner";

async function HistoryContent() {
  await connection();
  const analyses = await getAnalyses();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Analysis History"
        description="Review, compare, and manage your previous resume evaluation reports."
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "History" },
        ]}
      />

      <HistoryList initialAnalyses={analyses} />
    </div>
  );
}

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <Suspense
        fallback={
          <div className="flex items-center justify-center p-16">
            <Spinner size="large" label="Loading analysis history..." />
          </div>
        }
      >
        <HistoryContent />
      </Suspense>
    </div>
  );
}
