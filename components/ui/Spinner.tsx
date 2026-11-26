interface SpinnerProps {
  size?: "small" | "medium" | "large";
  label?: string;
}

export default function Spinner({
  size = "medium",
  label = "Loading...",
}: SpinnerProps) {
  const sizes = {
    small: "h-4 w-4 border-2",
    medium: "h-7 w-7 border-[3px]",
    large: "h-10 w-10 border-4",
  };

  return (
    <div
      className="flex items-center gap-3"
      role="status"
      aria-label={label}
    >
      <div
        className={`${sizes[size]} animate-spin rounded-full border-gray-200 border-t-blue-600`}
      />

      <span className="text-sm text-gray-600">
        {label}
      </span>
    </div>
  );
}