import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { SampleTable } from "@/components/SampleTable";
import { SectionHeader } from "@/components/SectionHeader";
import { getAssessment, parameterFields, samples, waterSources, type WaterParameters } from "@/lib/water";

type Indicator = {
  label: string;
  value: string;
  status: "Good" | "Watch" | "Risk";
  trend: string;
};

const dashboardKpis = [
  { label: "Total Samples", value: "12,842", detail: "Field and lab records consolidated" },
  { label: "Regions Covered", value: "82", detail: "District clusters under observation" },
  { label: "Average Water Index", value: "76", detail: "Current national BWI signal" },
  { label: "High Risk Zones", value: "19", detail: "Locations needing intervention" },
  { label: "Contamination Alerts", value: "47", detail: "Active chemical and quality alerts" },
  { label: "Water Sources Monitored", value: "6", detail: "Source categories in intelligence model" }
];

const topRisks = [
  {
    location: "Tondiarpet, Chennai",
    contamination: "Poor Turbidity",
    risk: "Critical",
    action: "Restrict direct use and escalate lab confirmation."
  },
  {
    location: "Kurla, Mumbai",
    contamination: "High Nitrate",
    risk: "High",
    action: "Route through RO treatment and repeat sampling."
  },
  {
    location: "Borewell Cluster, Jaipur",
    contamination: "High Fluoride",
    risk: "High",
    action: "Issue drinking advisory and test nearby wells."
  },
  {
    location: "Industrial Belt, Kanpur",
    contamination: "High Iron",
    risk: "Moderate",
    action: "Check source corrosion and filtration performance."
  },
  {
    location: "Peri-urban Supply, Hyderabad",
    contamination: "High TDS",
    risk: "Moderate",
    action: "Blend source water and monitor mineral load."
  }
];

const bwiWeights = [
  { label: "pH", weight: "15%" },
  { label: "TDS", weight: "15%" },
  { label: "Turbidity", weight: "15%" },
  { label: "Hardness", weight: "10%" },
  { label: "Iron", weight: "15%" },
  { label: "Fluoride", weight: "15%" },
  { label: "Nitrate", weight: "15%" }
];

export default function DashboardPage() {
  const assessments = samples.map((sample) => getAssessment(sample.parameters));
  const averageScore = Math.round(
    assessments.reduce((total, item) => total + item.score, 0) / assessments.length
  );
  const indicators = buildIndicators();
  const sourceDistribution = buildSourceDistribution();

  return (
    <AppShell>
      <section className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <SectionHeader
            eyebrow="Water Intelligence Dashboard"
            title="India's Water Intelligence Platform"
            description="Executive view of water quality evidence, BWI signals, source risk, and contamination trends for environmental decision-making."
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {dashboardKpis.map((kpi) => (
              <ExecutiveCard
                key={kpi.label}
                label={kpi.label}
                value={kpi.label === "Average Water Index" ? String(averageScore) : kpi.value}
                detail={kpi.detail}
              />
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-blue-200 bg-blue-50 p-5 shadow-sm">
          <p className="text-sm font-semibold text-blue-800">Field Workflow</p>
          <h2 className="mt-3 text-2xl font-bold text-slate-950">Collect water intelligence</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Capture GPS, media, source category, and quality parameters, then calculate a Blue Water Index assessment.
          </p>
          <Link
            href="/sample-entry"
            className="mt-5 inline-flex h-11 items-center rounded-lg bg-blue-700 px-4 text-sm font-bold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
          >
            Open sample entry
          </Link>
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_24rem]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <p className="text-sm font-semibold text-blue-700">Water Quality Indicators</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">Parameter intelligence</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {indicators.map((indicator) => (
              <IndicatorCard key={indicator.label} indicator={indicator} />
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-blue-700">BWI Methodology</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">Weighted quality model</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Blue Water Index normalizes key parameters and applies weighted risk contribution.
          </p>
          <div className="mt-4 space-y-3">
            {bwiWeights.map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex items-center justify-between text-sm font-semibold text-slate-700">
                  <span>{item.label}</span>
                  <span>{item.weight}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-700" style={{ width: item.weight }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_24rem]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-blue-700">Top Risk Locations</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">Priority contamination watchlist</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-100 font-semibold text-slate-700">
                <tr>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Contamination Type</th>
                  <th className="px-4 py-3">Risk Level</th>
                  <th className="px-4 py-3">Suggested Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {topRisks.map((risk) => (
                  <tr key={`${risk.location}-${risk.contamination}`} className="align-top">
                    <td className="px-4 py-4 font-semibold text-slate-950">{risk.location}</td>
                    <td className="px-4 py-4 text-slate-700">{risk.contamination}</td>
                    <td className="px-4 py-4">
                      <RiskPill risk={risk.risk} />
                    </td>
                    <td className="px-4 py-4 text-slate-700">{risk.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-semibold text-blue-700">Water Source Distribution</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">Source coverage</h2>
          <div className="mt-4 space-y-4">
            {sourceDistribution.map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex items-center justify-between text-sm font-semibold">
                  <span className="text-slate-700">{item.label}</span>
                  <span className="text-slate-950">{item.value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-700" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-600">Sample Registry</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">Recent sample records</h2>
          </div>
          <Link href="/samples" className="text-sm font-bold text-blue-700 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600">
            View all samples
          </Link>
        </div>
        <SampleTable samples={samples} />
      </section>
    </AppShell>
  );
}

function ExecutiveCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-semibold text-slate-600">{label}</p>
      <p className="mt-3 text-3xl font-black text-blue-800">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
    </div>
  );
}

function IndicatorCard({ indicator }: { indicator: Indicator }) {
  const statusClass = {
    Good: "bg-emerald-50 text-emerald-800 border-emerald-200",
    Watch: "bg-amber-50 text-amber-800 border-amber-200",
    Risk: "bg-rose-50 text-rose-800 border-rose-200"
  }[indicator.status];

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-600">{indicator.label}</p>
          <p className="mt-2 text-2xl font-black text-slate-950">{indicator.value}</p>
        </div>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${statusClass}`}>{indicator.status}</span>
      </div>
      <p className="mt-3 text-sm font-semibold text-blue-700">{indicator.trend}</p>
    </div>
  );
}

function RiskPill({ risk }: { risk: string }) {
  const className =
    risk === "Critical"
      ? "border-rose-200 bg-rose-50 text-rose-800"
      : risk === "High"
        ? "border-orange-200 bg-orange-50 text-orange-800"
        : "border-amber-200 bg-amber-50 text-amber-800";

  return <span className={`rounded-full border px-3 py-1 text-xs font-bold ${className}`}>{risk}</span>;
}

function buildIndicators(): Indicator[] {
  return parameterFields.map((field) => {
    const values = samples.map((sample) => sample.parameters[field.key]);
    const average = values.reduce((total, value) => total + value, 0) / values.length;
    const status = getIndicatorStatus(field.key, average);

    return {
      label: field.label,
      value: `${formatParameterValue(average)} ${field.unit}`,
      status,
      trend: status === "Good" ? "Stable trend" : status === "Watch" ? "Needs monitoring" : "Risk increasing"
    };
  });
}

function getIndicatorStatus(key: keyof WaterParameters, value: number): Indicator["status"] {
  const watchThresholds: Partial<Record<keyof WaterParameters, boolean>> = {
    ph: value < 6.5 || value > 8.5,
    tds: value > 500,
    turbidity: value > 1,
    hardness: value > 200,
    iron: value > 0.3,
    fluoride: value < 0.6 || value > 1.2,
    nitrate: value > 45,
    chloride: value > 250,
    dissolvedOxygen: value < 5,
    temperature: value < 18 || value > 30
  };
  const riskThresholds: Partial<Record<keyof WaterParameters, boolean>> = {
    tds: value > 1000,
    turbidity: value > 5,
    hardness: value > 450,
    iron: value > 0.8,
    fluoride: value > 1.5,
    nitrate: value > 65,
    chloride: value > 500,
    dissolvedOxygen: value < 3.5
  };

  if (riskThresholds[key]) {
    return "Risk";
  }

  if (watchThresholds[key]) {
    return "Watch";
  }

  return "Good";
}

function formatParameterValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(value < 10 ? 1 : 0);
}

function buildSourceDistribution() {
  const distribution: Record<string, number> = {
    Borewell: 26,
    "Municipal Supply": 24,
    "Tanker Water": 13,
    "Surface Water": 16,
    "RO Water": 12,
    "Open Well": 9
  };

  return waterSources
    .filter((source) => source !== "Other")
    .map((source) => ({ label: source, value: distribution[source] ?? 0 }));
}
