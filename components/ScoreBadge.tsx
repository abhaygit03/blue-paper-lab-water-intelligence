import type { Assessment } from "@/lib/water";

const riskClasses: Record<Assessment["riskLevel"], string> = {
  Low: "border-emerald-200 bg-emerald-50 text-emerald-800",
  Moderate: "border-amber-200 bg-amber-50 text-amber-800",
  High: "border-orange-200 bg-orange-50 text-orange-800",
  Critical: "border-rose-200 bg-rose-50 text-rose-800"
};

export function ScoreBadge({ assessment }: { assessment: Assessment }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-bold ${riskClasses[assessment.riskLevel]}`}>
      <span>{assessment.score}</span>
      <span>BWI</span>
      <span className="text-slate-400">/</span>
      <span>{assessment.riskLevel}</span>
    </div>
  );
}
