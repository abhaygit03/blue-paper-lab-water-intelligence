import Link from "next/link";
import type { ReactNode } from "react";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/sample-entry", label: "Sample Entry" },
  { href: "/samples", label: "Sample List" }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="border-b border-slate-200 bg-white/95 shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 font-black text-white">
              BP
            </div>
            <div>
              <p className="text-sm font-semibold text-blue-700">Blue Paper Lab</p>
              <p className="text-lg font-bold text-slate-950">Water Intelligence Platform</p>
            </div>
          </Link>

          <nav className="flex gap-2 overflow-x-auto rounded-lg border border-slate-200 bg-slate-100 p-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}
