"use client";

import { useState, useMemo } from "react";
import { getRecentSignals } from "@/lib/mock-data";
import { SignalTypeBadge, SignalStrengthBadge, getSignalConfig } from "@/components/signals/SignalBadge";
import { formatDate, formatFullDate } from "@/lib/utils";
import Link from "next/link";
import { Zap, Filter, RefreshCw } from "lucide-react";
import { SignalType, SignalStrength } from "@/lib/types";

const SIGNAL_TYPES: SignalType[] = [
  "resume_posted", "open_to_work", "job_application", "company_layoffs",
  "company_acquired", "nmls_new_state", "recruiter_contact", "networking_spike",
  "profile_updated", "competitor_connections", "production_drop", "conference_attendance",
  "company_review_posted", "nmls_renewal",
];

export default function SignalFeedPage() {
  const allSignals = useMemo(() => getRecentSignals(50), []);
  const [filterType, setFilterType] = useState<SignalType | "">("");
  const [filterStrength, setFilterStrength] = useState<SignalStrength | "">("");
  const [lastRefreshed] = useState(new Date());

  const filtered = allSignals.filter(s => {
    if (filterType && s.type !== filterType) return false;
    if (filterStrength && s.strength !== filterStrength) return false;
    return true;
  });

  const highCount = filtered.filter(s => s.strength === "high").length;
  const todayCount = filtered.filter(s => {
    const d = new Date(s.date);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Signal Feed</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {filtered.length} signals · {highCount} high strength · {todayCount} today
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <RefreshCw className="w-3 h-3" />
          Updated {lastRefreshed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-3">
        <Filter className="w-4 h-4 text-slate-400 shrink-0" />
        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value as SignalType | "")}
          className="text-xs rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition"
        >
          <option value="">All signal types</option>
          {SIGNAL_TYPES.map(t => {
            const cfg = getSignalConfig(t);
            return <option key={t} value={t}>{cfg.label}</option>;
          })}
        </select>
        <select
          value={filterStrength}
          onChange={e => setFilterStrength(e.target.value as SignalStrength | "")}
          className="text-xs rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition"
        >
          <option value="">All strengths</option>
          <option value="high">High strength</option>
          <option value="medium">Medium strength</option>
          <option value="low">Low strength</option>
        </select>
        {(filterType || filterStrength) && (
          <button
            onClick={() => { setFilterType(""); setFilterStrength(""); }}
            className="text-xs text-red-500 hover:text-red-700 transition-colors ml-auto"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Signal Feed */}
      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-50">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">No signals match the current filters.</div>
        ) : (
          filtered.map((signal) => {
            const config = getSignalConfig(signal.type);
            const Icon = config.icon;
            return (
              <div key={signal.id} className="flex items-start gap-4 p-4 hover:bg-slate-50 transition-colors">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${config.bg}`}>
                  <Icon className={`w-4 h-4 ${config.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Link href={`/prospects/${signal.prospectId}`} className="font-semibold text-sm text-slate-900 hover:text-indigo-600 transition-colors">
                      {signal.prospectName}
                    </Link>
                    <span className="text-xs text-slate-400">{signal.prospectTitle} · {signal.prospectCompany}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{signal.description}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <SignalTypeBadge type={signal.type} size="sm" />
                    <SignalStrengthBadge strength={signal.strength} />
                    <span className="text-xs text-slate-400">{signal.source}</span>
                    <span className="text-xs text-slate-300 ml-auto">{formatFullDate(signal.date)} ({formatDate(signal.date)})</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
