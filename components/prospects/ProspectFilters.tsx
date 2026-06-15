"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SignalType } from "@/lib/types";
import { cn } from "@/lib/utils";

const SIGNAL_TYPE_OPTIONS: { value: SignalType; label: string }[] = [
  { value: "resume_posted", label: "Resume Posted" },
  { value: "open_to_work", label: "Open to Work" },
  { value: "job_application", label: "Job Application" },
  { value: "company_layoffs", label: "Company Layoffs" },
  { value: "company_acquired", label: "M&A Activity" },
  { value: "nmls_new_state", label: "NMLS New State" },
  { value: "recruiter_contact", label: "Recruiter Contact" },
  { value: "networking_spike", label: "Networking Spike" },
];

const TITLE_OPTIONS = [
  "Loan Officer",
  "Senior Loan Officer",
  "Branch Manager",
  "Producing Branch Manager",
];

const STATE_OPTIONS = ["TX", "FL", "CA", "IL", "GA", "MI", "CO", "NC", "AZ", "MA", "MN", "TN"];

export function ProspectFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    startTransition(() => router.push(`/prospects?${params.toString()}`));
  }

  function clearAll() {
    startTransition(() => router.push("/prospects"));
  }

  const hasFilters = searchParams.size > 0;
  const currentSignal = searchParams.get("signal") || "";
  const currentTitle = searchParams.get("title") || "";
  const currentState = searchParams.get("state") || "";
  const currentMin = searchParams.get("minScore") || "";

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-2 mb-3">
        <SlidersHorizontal className="w-4 h-4 text-slate-500" />
        <span className="text-sm font-semibold text-slate-700">Filters</span>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="ml-auto flex items-center gap-1 text-xs text-slate-500 hover:text-red-500 transition-colors"
          >
            <X className="w-3 h-3" /> Clear all
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Signal Type */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Signal Type</label>
          <select
            value={currentSignal}
            onChange={(e) => updateParam("signal", e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 transition"
          >
            <option value="">All signals</option>
            {SIGNAL_TYPE_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Title</label>
          <select
            value={currentTitle}
            onChange={(e) => updateParam("title", e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 transition"
          >
            <option value="">All titles</option>
            {TITLE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* State */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">State</label>
          <select
            value={currentState}
            onChange={(e) => updateParam("state", e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 transition"
          >
            <option value="">All states</option>
            {STATE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Min Score */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Min Intent Score</label>
          <select
            value={currentMin}
            onChange={(e) => updateParam("minScore", e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 transition"
          >
            <option value="">Any score</option>
            <option value="75">≥ 75 (High)</option>
            <option value="50">≥ 50 (Medium+)</option>
            <option value="25">≥ 25 (Low+)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
