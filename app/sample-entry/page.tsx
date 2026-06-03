"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { SectionHeader } from "@/components/SectionHeader";
import {
  assessWater,
  calculateBwi,
  parameterFields,
  waterSources,
  type Assessment,
  type WaterParameters,
  type WaterSource
} from "@/lib/water";

type LocationStatus = "idle" | "loading" | "success" | "error";

type LocationFields = {
  latitude: number | null;
  longitude: number | null;
  state: string;
  district: string;
  city: string;
  locality: string;
  pincode: string;
};

const initialParameters: WaterParameters = {
  ph: 7.1,
  tds: 380,
  turbidity: 1.4,
  hardness: 160,
  iron: 0.18,
  fluoride: 0.7,
  nitrate: 21,
  chloride: 130,
  dissolvedOxygen: 5.8,
  temperature: 26
};

export default function SampleEntryPage() {
  const [sampleId, setSampleId] = useState("Generating...");
  const [sampledAt, setSampledAt] = useState("Generating...");
  const [locationStatus, setLocationStatus] = useState<LocationStatus>("idle");
  const [locationMessage, setLocationMessage] = useState("GPS coordinates will be captured from the browser.");
  const [location, setLocation] = useState<LocationFields>({
    latitude: null,
    longitude: null,
    state: "",
    district: "",
    city: "",
    locality: "",
    pincode: ""
  });
  const [source, setSource] = useState<WaterSource>("Borewell");
  const [parameters, setParameters] = useState<WaterParameters>(initialParameters);
  const [waterPhoto, setWaterPhoto] = useState<{ name: string; url: string } | null>(null);
  const [devicePhoto, setDevicePhoto] = useState<{ name: string; url: string } | null>(null);
  const [notes, setNotes] = useState("");
  const [assessment, setAssessment] = useState<Assessment | null>(null);

  useEffect(() => {
    const now = new Date();
    const compactDate = now.toISOString().slice(0, 10).replaceAll("-", "");
    setSampleId(`WID-${compactDate}-${String(now.getTime()).slice(-4)}`);
    setSampledAt(now.toLocaleString());
    captureLocation();
  }, []);

  const canSubmit = useMemo(() => {
    return Boolean(
      location.latitude &&
        location.longitude &&
        location.state &&
        location.district &&
        location.city &&
        location.locality &&
        location.pincode &&
        waterPhoto &&
        devicePhoto
    );
  }, [location, waterPhoto, devicePhoto]);

  function captureLocation() {
    if (!("geolocation" in navigator)) {
      setLocationStatus("error");
      setLocationMessage("Geolocation is unavailable in this browser.");
      return;
    }

    setLocationStatus("loading");
    setLocationMessage("Requesting GPS permission...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation((current) => ({
          ...current,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }));
        setLocationStatus("success");
        setLocationMessage("GPS latitude and longitude captured.");
      },
      () => {
        setLocationStatus("error");
        setLocationMessage("GPS capture failed. Allow location access and retry.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }

  function updateLocationField(key: keyof LocationFields, value: string) {
    setLocation((current) => ({ ...current, [key]: value }));
    setAssessment(null);
  }

  function updateParameter(key: keyof WaterParameters, value: string) {
    setParameters((current) => ({ ...current, [key]: Number(value) }));
    setAssessment(null);
  }

  function handleImageChange(
    event: ChangeEvent<HTMLInputElement>,
    setter: (value: { name: string; url: string } | null) => void
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setter({
      name: file.name,
      url: URL.createObjectURL(file)
    });
    setAssessment(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const score = calculateBwi(parameters);
    setAssessment(assessWater(score));
  }

  return (
    <AppShell>
      <SectionHeader
        eyebrow="Field collection"
        title="Sample Entry"
        description="Capture traceable sample metadata, source category, test values, GPS coordinates, and field media for BWI scoring."
      />

      <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-[1fr_24rem]">
        <div className="space-y-5">
          <Panel title="Sample Information">
            <div className="grid gap-4 sm:grid-cols-2">
              <ReadOnlyField label="Sample ID" value={sampleId} />
              <ReadOnlyField label="Sample Date & Time" value={sampledAt} />
              <ReadOnlyField label="GPS Latitude" value={location.latitude?.toFixed(6) ?? "Capturing..."} />
              <ReadOnlyField label="GPS Longitude" value={location.longitude?.toFixed(6) ?? "Capturing..."} />
              <TextField label="State" value={location.state} onChange={(value) => updateLocationField("state", value)} />
              <TextField label="District" value={location.district} onChange={(value) => updateLocationField("district", value)} />
              <TextField label="City" value={location.city} onChange={(value) => updateLocationField("city", value)} />
              <TextField label="Locality" value={location.locality} onChange={(value) => updateLocationField("locality", value)} />
              <TextField label="Pincode" value={location.pincode} onChange={(value) => updateLocationField("pincode", value)} />
            </div>
            <div className="mt-4 flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className={locationStatus === "error" ? "text-sm text-rose-700" : "text-sm text-slate-700"}>
                {locationMessage}
              </p>
              <button
                type="button"
                onClick={captureLocation}
                disabled={locationStatus === "loading"}
                className="h-10 rounded-lg border border-blue-700 px-4 text-sm font-bold text-blue-800 transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:cursor-wait disabled:opacity-60"
              >
                {locationStatus === "loading" ? "Capturing..." : "Retry GPS"}
              </button>
            </div>
          </Panel>

          <Panel title="Water Source">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {waterSources.map((item) => (
                <label
                  key={item}
                  className={`cursor-pointer rounded-lg border p-4 transition ${
                    source === item
                      ? "border-blue-700 bg-blue-50 text-blue-900 shadow-sm"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="waterSource"
                    value={item}
                    checked={source === item}
                    onChange={() => {
                      setSource(item);
                      setAssessment(null);
                    }}
                    className="sr-only"
                  />
                  <span className="text-sm font-bold">{item}</span>
                </label>
              ))}
            </div>
          </Panel>

          <Panel title="Water Quality Parameters">
            <div className="grid gap-4 sm:grid-cols-2">
              {parameterFields.map((field) => (
                <label key={field.key} className="grid gap-2">
                  <span className="flex items-center justify-between text-sm font-bold text-slate-800">
                    {field.label}
                    <span className="text-xs text-slate-600">{field.unit}</span>
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    value={parameters[field.key]}
                    placeholder={field.placeholder}
                    onChange={(event) => updateParameter(field.key, event.target.value)}
                    className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-slate-950 outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
                  />
                </label>
              ))}
            </div>
          </Panel>

          <Panel title="Media">
            <div className="grid gap-4 sm:grid-cols-2">
              <UploadField
                id="water-source-photo"
                label="Water Source Photo"
                file={waterPhoto}
                onChange={(event) => handleImageChange(event, setWaterPhoto)}
              />
              <UploadField
                id="test-device-photo"
                label="Test Device Photo"
                file={devicePhoto}
                onChange={(event) => handleImageChange(event, setDevicePhoto)}
              />
            </div>
            <label className="mt-4 grid gap-2">
              <span className="text-sm font-bold text-slate-800">Optional Notes</span>
              <textarea
                value={notes}
                onChange={(event) => {
                  setNotes(event.target.value);
                  setAssessment(null);
                }}
                rows={4}
                placeholder="Field observations, odor, color, recent rainfall, community complaints..."
                className="rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
              />
            </label>
          </Panel>
        </div>

        <aside className="space-y-5">
          <div className="sticky top-5 rounded-lg border border-blue-200 bg-blue-50 p-5 shadow-sm">
            <p className="text-sm font-semibold text-blue-800">BWI Assessment</p>
            {assessment ? (
              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-sm text-slate-700">Overall Water Score</p>
                  <p className="mt-1 text-6xl font-black text-slate-950">{assessment.score}</p>
                </div>
                <AssessmentRow label="Drinking Suitability" value={assessment.suitability} />
                <AssessmentRow label="Treatment Recommendation" value={assessment.treatment} />
                <AssessmentRow label="Risk Level" value={assessment.riskLevel} />
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-slate-700">
                Submit the sample to calculate the Blue Water Index score and operational recommendation.
              </p>
            )}
            <button
              type="submit"
              disabled={!canSubmit}
              className="mt-5 h-12 w-full rounded-lg bg-blue-700 px-5 text-sm font-black text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
              Submit and calculate BWI
            </button>
          </div>
        </aside>
      </form>
    </AppShell>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-slate-950">{title}</h2>
      {children}
    </section>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-slate-800">{label}</span>
      <input
        value={value}
        readOnly
        className="h-11 rounded-lg border border-slate-200 bg-slate-100 px-3 text-slate-700 outline-none"
      />
    </label>
  );
}

function TextField({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-slate-800">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-slate-950 outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

function UploadField({
  id,
  label,
  file,
  onChange
}: {
  id: string;
  label: string;
  file: { name: string; url: string } | null;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-blue-300 bg-slate-50 text-center transition hover:bg-blue-50 focus-within:ring-2 focus-within:ring-blue-600"
      >
        {file ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={file.url} alt={`${label} preview`} className="h-48 w-full object-cover" />
        ) : (
          <div className="px-4">
            <p className="text-sm font-bold text-blue-800">{label}</p>
            <p className="mt-2 text-xs text-slate-600">Open camera or upload image</p>
          </div>
        )}
      </label>
      <input id={id} type="file" accept="image/*" capture="environment" onChange={onChange} className="sr-only" />
      {file ? <p className="mt-2 text-xs text-slate-600">{file.name}</p> : null}
    </div>
  );
}

function AssessmentRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <p className="text-sm font-semibold text-slate-600">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-slate-900">{value}</p>
    </div>
  );
}
