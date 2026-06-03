import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ScoreBadge } from "@/components/ScoreBadge";
import { SectionHeader } from "@/components/SectionHeader";
import { getAssessment, parameterFields, samples } from "@/lib/water";

export function generateStaticParams() {
  return samples.map((sample) => ({
    id: sample.id
  }));
}

export default async function SampleDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sample = samples.find((item) => item.id === id);

  if (!sample) {
    notFound();
  }

  const assessment = getAssessment(sample.parameters);

  return (
    <AppShell>
      <div className="mb-5">
        <Link href="/samples" className="text-sm font-bold text-blue-700 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600">
          Back to samples
        </Link>
      </div>
      <SectionHeader
        eyebrow="Sample Detail"
        title={sample.id}
        description={`${sample.locality}, ${sample.city}, ${sample.state} | ${new Date(sample.sampledAt).toLocaleString()}`}
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_24rem]">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-700">Overall Water Score</p>
              <p className="mt-1 text-5xl font-black text-slate-950">{assessment.score}</p>
            </div>
            <ScoreBadge assessment={assessment} />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <InfoBlock label="Drinking Suitability" value={assessment.suitability} />
            <InfoBlock label="Treatment Recommendation" value={assessment.treatment} />
            <InfoBlock label="Risk Level" value={assessment.riskLevel} />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {parameterFields.map((field) => (
              <div key={field.key} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-600">{field.label}</p>
                <p className="mt-2 text-2xl font-bold text-slate-950">
                  {sample.parameters[field.key]} <span className="text-sm text-slate-600">{field.unit}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-bold text-slate-950">Sample Media</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <MediaBlock label="Water Source Photo" value={sample.media.waterSourcePhoto} />
              <MediaBlock label="Test Device Photo" value={sample.media.testDevicePhoto} />
            </div>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Location</h2>
            <dl className="mt-4 grid gap-3 text-sm">
              <DetailRow label="State" value={sample.state} />
              <DetailRow label="District" value={sample.district} />
              <DetailRow label="City" value={sample.city} />
              <DetailRow label="Locality" value={sample.locality} />
              <DetailRow label="Pincode" value={sample.pincode} />
              <DetailRow label="GPS" value={`${sample.latitude.toFixed(5)}, ${sample.longitude.toFixed(5)}`} />
            </dl>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Water Source</h2>
            <p className="mt-3 rounded-lg bg-blue-50 p-3 font-bold text-blue-800">{sample.source}</p>
            <p className="mt-4 text-sm leading-6 text-slate-600">{sample.notes}</p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-semibold text-slate-600">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">{value}</p>
    </div>
  );
}

function MediaBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-blue-100 bg-blue-50">
      <div className="flex h-40 items-center justify-center bg-[linear-gradient(135deg,#eff6ff,#f8fafc)]">
        <div className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-800">
          {value}
        </div>
      </div>
      <div className="border-t border-blue-100 bg-white p-3">
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        <p className="mt-1 text-xs text-slate-500">Mock media placeholder</p>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3 last:border-b-0 last:pb-0">
      <dt className="text-slate-600">{label}</dt>
      <dd className="text-right font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
