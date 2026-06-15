import { COMPANIES, PROSPECTS } from "@/lib/mock-data";
import { Building2, Users, AlertTriangle, Eye, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CompaniesPage() {
  const companiesWithCounts = COMPANIES.map(company => ({
    ...company,
    prospectCount: PROSPECTS.filter(p => p.companyId === company.id).length,
    highIntentCount: PROSPECTS.filter(p => p.companyId === company.id && p.intentScore >= 75).length,
  })).sort((a, b) => b.highIntentCount - a.highIntentCount || b.prospectCount - a.prospectCount);

  const watchlisted = companiesWithCounts.filter(c => c.watchlisted);
  const others = companiesWithCounts.filter(c => !c.watchlisted);

  const tierLabels = {
    "top-10": { label: "Top 10 Lender", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    "regional": { label: "Regional Lender", color: "bg-blue-50 text-blue-700 border-blue-200" },
    "community": { label: "Community Bank", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    "broker": { label: "Broker Shop", color: "bg-slate-100 text-slate-600 border-slate-200" },
  };

  function CompanyCard({ company }: { company: typeof companiesWithCounts[number] }) {
    const tier = tierLabels[company.tier];
    return (
      <div className={cn(
        "bg-white rounded-xl border p-5 space-y-3 hover:shadow-sm transition-shadow",
        company.watchlisted ? "border-indigo-200 ring-1 ring-indigo-100" : "border-slate-200"
      )}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <div className="font-semibold text-slate-900 text-sm">{company.name}</div>
              {company.ticker && <div className="text-xs text-slate-500">${company.ticker}</div>}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {company.watchlisted && (
              <span className="flex items-center gap-1 text-xs bg-indigo-50 text-indigo-600 border border-indigo-200 px-2 py-0.5 rounded-full">
                <Eye className="w-2.5 h-2.5" /> Watching
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className={cn("text-xs px-2 py-0.5 rounded-full border font-medium", tier.color)}>
            {tier.label}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            {company.headcount.toLocaleString()} employees
          </span>
        </div>

        {company.recentNews && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">{company.recentNews}</p>
          </div>
        )}

        <div className="flex items-center gap-4 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{company.prospectCount}</span> tracked
            </span>
          </div>
          {company.highIntentCount > 0 && (
            <div className="flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs text-red-600 font-medium">
                {company.highIntentCount} high intent
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Companies</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {COMPANIES.length} lenders tracked · {watchlisted.length} on watchlist
        </p>
      </div>

      {watchlisted.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-4 h-4 text-indigo-500" />
            <h2 className="text-sm font-semibold text-slate-700">Watchlist</h2>
            <span className="text-xs bg-indigo-50 text-indigo-600 border border-indigo-200 px-2 py-0.5 rounded-full">{watchlisted.length}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {watchlisted.map(c => <CompanyCard key={c.id} company={c} />)}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold text-slate-700 mb-3">All Tracked Lenders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {others.map(c => <CompanyCard key={c.id} company={c} />)}
        </div>
      </div>
    </div>
  );
}
