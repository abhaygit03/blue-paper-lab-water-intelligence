import Link from "next/link";
import { getAssessment, type Sample } from "@/lib/water";
import { ScoreBadge } from "./ScoreBadge";

export function SampleTable({ samples }: { samples: Sample[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-100 text-sm font-semibold text-slate-700">
            <tr>
              <th className="px-4 py-3">Sample</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">BWI Score</th>
              <th className="px-4 py-3">Risk Level</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {samples.map((sample) => {
              const assessment = getAssessment(sample.parameters);

              return (
                <tr key={sample.id} className="align-top transition hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <p className="font-bold text-slate-950">{sample.id}</p>
                    <p className="mt-1 text-slate-600">{new Date(sample.sampledAt).toLocaleString()}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-slate-900">{sample.city}</p>
                    <p className="mt-1 text-slate-600">{sample.locality}, {sample.state}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-700">{sample.source}</td>
                  <td className="px-4 py-4">
                    <p className="text-lg font-black text-blue-800">{assessment.score}</p>
                  </td>
                  <td className="px-4 py-4">
                    <ScoreBadge assessment={assessment} />
                  </td>
                  <td className="px-4 py-4">
                    <Link href={`/samples/${sample.id}`} className="font-bold text-blue-700 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600">
                      View detail
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
