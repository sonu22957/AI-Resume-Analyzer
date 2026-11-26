import Link from "next/link";
import Card from "@/components/ui/Card";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: string;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  icon = "📂",
}: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center justify-center p-12 text-center bg-white border-dashed border-2 border-gray-300">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
        {icon}
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 shadow-sm"
        >
          {actionLabel}
        </Link>
      )}
    </Card>
  );
}
