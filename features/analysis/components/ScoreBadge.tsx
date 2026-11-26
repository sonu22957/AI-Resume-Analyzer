import { getScoreColor } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
  label?: string;
  size?: "sm" | "md" | "lg";
}

export default function ScoreBadge({
  score,
  label,
  size = "md",
}: ScoreBadgeProps) {
  const colors = getScoreColor(score);

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs font-semibold",
    md: "px-3 py-1 text-sm font-bold",
    lg: "px-4 py-1.5 text-base font-extrabold",
  };

  const getLabel = () => {
    if (label) return label;
    if (score >= 80) return "Excellent";
    if (score >= 65) return "Good";
    if (score >= 50) return "Needs Work";
    return "Critical";
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border} ${sizeClasses[size]}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          score >= 80
            ? "bg-emerald-500"
            : score >= 65
              ? "bg-blue-500"
              : score >= 50
                ? "bg-amber-500"
                : "bg-rose-500"
        }`}
      />
      <span>{score}%</span>
      <span className="font-normal opacity-75">· {getLabel()}</span>
    </span>
  );
}
