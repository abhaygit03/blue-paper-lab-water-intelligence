export function MetricCard({
  label,
  value,
  detail,
  tone = "cyan"
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "cyan" | "emerald" | "amber" | "rose";
}) {
  const toneClass = {
    cyan: "text-blue-700",
    emerald: "text-blue-700",
    amber: "text-amber-700",
    rose: "text-rose-700"
  }[tone];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-600">{label}</p>
      <p className={`mt-3 text-3xl font-bold ${toneClass}`}>{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
    </div>
  );
}
