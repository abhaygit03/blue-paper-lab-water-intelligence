"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

type AuthMode = "login" | "signup" | "code";

export default function Home() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [oneTimeCode, setOneTimeCode] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const actionLabel = useMemo(() => {
    if (mode === "signup") {
      return "Create account";
    }

    if (mode === "code") {
      return oneTimeCode ? "Verify code" : "Send one-time code";
    }

    return "Sign in";
  }, [mode, oneTimeCode]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (mode === "code" && !oneTimeCode) {
      setStatusMessage(`One-time code sent to ${email || "your email address"}.`);
      return;
    }

    if (mode === "signup") {
      setStatusMessage("Account created for review. Connect an auth provider to activate real email verification.");
      return;
    }

    if (mode === "code") {
      setStatusMessage("Code verified. You can now continue to the platform dashboard.");
      return;
    }

    setStatusMessage("Signed in locally. Use the dashboard to continue sample monitoring.");
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fbff_0%,#edf5ff_48%,#f8fafc_100%)] text-slate-950">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-700 font-black text-white">
            BP
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-700">The Blue Paper Lab</p>
            <p className="text-lg font-bold">Water Intelligence Platform</p>
          </div>
        </div>
        <Link
          href="/dashboard"
          className="hidden rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-800 shadow-sm transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-600 sm:inline-flex"
        >
          Open dashboard
        </Link>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 pt-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:px-8 lg:pb-16 lg:pt-10">
        <div className="flex flex-col justify-center">
          <p className="inline-flex w-fit rounded-full border border-blue-200 bg-white px-3 py-1 text-sm font-semibold text-blue-800 shadow-sm">
            Water Intelligence for India
          </p>
          <h1 className="mt-4 max-w-3xl text-2xl font-black tracking-normal text-slate-950 sm:text-3xl lg:text-[2.5rem] lg:leading-tight">
            India&apos;s Water Intelligence Platform
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-black sm:text-base">
            भारत के विभिन्न क्षेत्रों में जल गुणवत्ता, प्रदूषण संकेतों और उभरते जोखिमों की बेहतर समझ विकसित करने हेतु विश्वसनीय आंकड़ों, विश्लेषण और जल गुणवत्ता संकेतकों का उपयोग। जल संसाधनों की वास्तविक स्थिति को अधिक स्पष्ट और समझने योग्य बनाने का प्रयास।
          </p>

          <IntelligencePanel />

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <InfoCard label="Sample integrity" value="GPS, media, and timestamps for every collection point." />
            <InfoCard label="Water testing" value="pH, TDS, turbidity, hardness, minerals, and oxygen tracking." />
            <InfoCard label="Decision support" value="Suitability, risk level, and treatment recommendations." />
          </div>
        </div>

        <div className="self-start rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-blue-950/10 lg:mt-16">
          <div>
            <p className="text-sm font-semibold text-blue-700">Secure Access</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">Sign in to Blue Paper Lab</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Use email and password, create a new email account, or request a one-time code.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
            <ModeButton active={mode === "login"} label="Login" onClick={() => setMode("login")} />
            <ModeButton active={mode === "signup"} label="Sign up" onClick={() => setMode("signup")} />
            <ModeButton active={mode === "code"} label="Code" onClick={() => setMode("code")} />
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="grid gap-2">
              <span className="text-sm font-bold text-slate-800">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setStatusMessage("");
                }}
                required
                placeholder="name@organization.com"
                className="h-12 rounded-lg border border-slate-300 bg-white px-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            {mode !== "code" ? (
              <label className="grid gap-2">
                <span className="text-sm font-bold text-slate-800">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setStatusMessage("");
                  }}
                  required
                  minLength={8}
                  placeholder="Minimum 8 characters"
                  className="h-12 rounded-lg border border-slate-300 bg-white px-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
                />
              </label>
            ) : (
              <label className="grid gap-2">
                <span className="text-sm font-bold text-slate-800">One-time code</span>
                <input
                  inputMode="numeric"
                  value={oneTimeCode}
                  onChange={(event) => {
                    setOneTimeCode(event.target.value);
                    setStatusMessage("");
                  }}
                  placeholder="Enter code after requesting it"
                  className="h-12 rounded-lg border border-slate-300 bg-white px-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-700 focus:ring-4 focus:ring-blue-100"
                />
              </label>
            )}

            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-blue-700 px-5 text-sm font-black text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
            >
              {actionLabel}
            </button>
          </form>

          {statusMessage ? (
            <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm font-semibold leading-6 text-blue-900">
              {statusMessage}
            </div>
          ) : null}

          <Link
            href="/dashboard"
            className="mt-4 flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            Continue to demo dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}

function ModeButton({
  active,
  label,
  onClick
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 rounded-md text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-blue-600 ${
        active ? "bg-white text-blue-800 shadow-sm" : "text-slate-700 hover:bg-white/70"
      }`}
    >
      {label}
    </button>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-blue-100 bg-white/80 p-4 shadow-sm">
      <p className="text-sm font-semibold text-blue-700">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{value}</p>
    </div>
  );
}

function IntelligencePanel() {
  const metrics = [
    { label: "Total Samples", value: "12,842" },
    { label: "Regions Covered", value: "82" },
    { label: "Average Water Index (BWI)", value: "76" },
    { label: "High Risk Zones", value: "19" },
    { label: "Contamination Alerts", value: "47" },
    { label: "Water Sources Monitored", value: "6" }
  ];

  return (
    <div className="mt-7 overflow-hidden rounded-lg border border-blue-200 bg-white shadow-xl shadow-blue-950/10">
      <div className="flex flex-col gap-3 border-b border-blue-100 bg-blue-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-800">Water Intelligence Overview</p>
          <p className="mt-1 text-sm leading-6 text-slate-700">National water-quality signal monitoring and sample intelligence.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-bold text-blue-800">
          <span className="h-2 w-2 rounded-full bg-blue-600 water-pulse" />
          Live Index
        </div>
      </div>

      <div className="p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-slate-600">{metric.label}</p>
              <p className="mt-3 text-3xl font-black text-blue-800">{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-[linear-gradient(135deg,#f8fbff,#edf6ff_45%,#eefbf3)]">
          <div className="border-b border-slate-200 bg-white/75 px-4 py-3">
            <h2 className="text-lg font-black text-slate-950">India Water Intelligence Map</h2>
            <p className="mt-1 text-sm font-semibold text-slate-600">Contamination visibility across regions</p>
          </div>

          <div className="relative min-h-80 overflow-hidden p-5">
            <div className="water-scan" />
            <div className="absolute inset-x-5 top-8 h-px bg-blue-200/80" />
            <div className="absolute inset-x-5 top-1/2 h-px bg-blue-200/70" />
            <div className="absolute inset-x-5 bottom-10 h-px bg-blue-200/60" />
            <div className="absolute left-1/4 top-5 h-[88%] w-px bg-blue-200/70" />
            <div className="absolute left-1/2 top-5 h-[88%] w-px bg-blue-200/60" />
            <div className="absolute right-1/4 top-5 h-[88%] w-px bg-blue-200/70" />

            <div className="relative mx-auto h-72 max-w-sm">
              <div className="absolute left-[38%] top-[4%] h-[88%] w-[34%] rotate-6 rounded-[55%_45%_58%_42%] border border-blue-200 bg-white/70 shadow-inner" />
              <div className="absolute left-[28%] top-[18%] h-[62%] w-[42%] -rotate-12 rounded-[45%_55%_48%_52%] border border-blue-100 bg-blue-50/70" />
              <RiskPin className="left-[44%] top-[18%]" tone="yellow" label="North" />
              <RiskPin className="left-[35%] top-[46%]" tone="green" label="West" />
              <RiskPin className="left-[56%] top-[50%]" tone="red" label="East" />
              <RiskPin className="left-[48%] top-[72%]" tone="yellow" label="South" />
              <RiskPin className="left-[61%] top-[33%]" tone="green" label="Central" />
            </div>

            <div className="relative z-10 mt-3 flex flex-wrap gap-3 rounded-lg border border-white bg-white/80 p-3 text-xs font-bold text-slate-700 shadow-sm">
              <LegendDot color="bg-emerald-500" label="Low risk" />
              <LegendDot color="bg-amber-400" label="Watch zone" />
              <LegendDot color="bg-rose-600" label="High risk" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RiskPin({
  className,
  tone,
  label
}: {
  className: string;
  tone: "green" | "yellow" | "red";
  label: string;
}) {
  const colorClass = {
    green: "bg-emerald-500 ring-emerald-200",
    yellow: "bg-amber-400 ring-amber-200",
    red: "bg-rose-600 ring-rose-200"
  }[tone];

  return (
    <div className={`absolute z-20 ${className}`}>
      <span className={`block h-4 w-4 rounded-full ${colorClass} ring-8 water-pulse`} />
      <span className="mt-2 block rounded-full bg-white/90 px-2 py-1 text-[0.65rem] font-bold text-slate-700 shadow-sm">
        {label}
      </span>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}
