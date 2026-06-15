import { cn, getIntentLevel } from "@/lib/utils";

interface IntentScoreBadgeProps {
  score: number;
  showLabel?: boolean;
  size?: "sm" | "md";
}

const levelConfig = {
  high: { label: "High", className: "bg-red-50 text-red-700 border-red-200" },
  medium: { label: "Medium", className: "bg-amber-50 text-amber-700 border-amber-200" },
  low: { label: "Low", className: "bg-slate-50 text-slate-600 border-slate-200" },
};

export function IntentScoreBadge({ score, showLabel = true, size = "md" }: IntentScoreBadgeProps) {
  const level = getIntentLevel(score);
  const config = levelConfig[level];

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border font-medium",
      size === "sm" ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1",
      config.className
    )}>
      <span className={cn(
        "w-1.5 h-1.5 rounded-full",
        level === "high" ? "bg-red-500" : level === "medium" ? "bg-amber-500" : "bg-slate-400"
      )} />
      <span className="font-bold">{score}</span>
      {showLabel && <span className="opacity-75">{config.label}</span>}
    </span>
  );
}
