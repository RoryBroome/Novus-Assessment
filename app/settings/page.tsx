import { CheckCircle2, Settings, Database, Bell, Key } from "lucide-react";

const DATA_SOURCES = [
  { name: "LinkedIn Sales Navigator", description: "Detect Open to Work signals, networking activity, recruiter contacts", status: "active" },
  { name: "Indeed Job Board", description: "Monitor resume uploads and job applications for mortgage roles", status: "active" },
  { name: "ZipRecruiter", description: "Track resume postings targeting LO and Branch Manager positions", status: "active" },
  { name: "MortgageJobs.com", description: "Industry-specific job board monitoring", status: "active" },
  { name: "NMLS Registry", description: "License transfers, renewals, and new state applications", status: "active" },
  { name: "Glassdoor", description: "Company reviews and disengagement signals", status: "active" },
  { name: "HousingWire / National Mortgage News", description: "Industry news: layoffs, acquisitions, restructurings", status: "active" },
  { name: "HMDA Public Data", description: "Annual production volume tracking for intent correlation", status: "active" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">Manage data sources and platform configuration</p>
      </div>

      {/* Data Sources */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100">
          <Database className="w-4 h-4 text-indigo-500" />
          <h2 className="font-semibold text-slate-900 text-sm">Data Sources</h2>
        </div>
        <div className="divide-y divide-slate-50">
          {DATA_SOURCES.map((source) => (
            <div key={source.name} className="flex items-center gap-4 px-5 py-3.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-900">{source.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{source.description}</div>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-medium shrink-0">
                Active
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100">
          <Bell className="w-4 h-4 text-indigo-500" />
          <h2 className="font-semibold text-slate-900 text-sm">Alert Preferences</h2>
        </div>
        <div className="px-5 py-4 space-y-3">
          {[
            { label: "New high-intent prospect detected", enabled: true },
            { label: "Prospect score crosses 75 threshold", enabled: true },
            { label: "Company layoff announcement", enabled: true },
            { label: "NMLS license transfer detected", enabled: false },
            { label: "Weekly digest email", enabled: true },
          ].map((alert) => (
            <div key={alert.label} className="flex items-center justify-between">
              <span className="text-sm text-slate-700">{alert.label}</span>
              <div className={`w-10 h-5 rounded-full flex items-center transition-colors px-0.5 ${alert.enabled ? "bg-indigo-500 justify-end" : "bg-slate-200 justify-start"}`}>
                <div className="w-4 h-4 rounded-full bg-white shadow-sm" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* API Key */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100">
          <Key className="w-4 h-4 text-indigo-500" />
          <h2 className="font-semibold text-slate-900 text-sm">API Access</h2>
        </div>
        <div className="px-5 py-4">
          <div className="text-sm text-slate-600 mb-3">Use the API to integrate intent data with your CRM or outreach platform.</div>
          <div className="flex items-center gap-2">
            <div className="flex-1 font-mono text-xs bg-slate-100 text-slate-500 rounded-lg px-3 py-2 border border-slate-200">
              nvs_live_••••••••••••••••••••••••••••••••
            </div>
            <button className="text-sm font-medium text-indigo-600 border border-indigo-200 bg-indigo-50 rounded-lg px-3 py-2 hover:bg-indigo-100 transition-colors">
              Reveal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
