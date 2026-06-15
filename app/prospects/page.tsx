import { PROSPECTS } from "@/lib/mock-data";
import { ProspectTable } from "@/components/prospects/ProspectTable";
import { ProspectFilters } from "@/components/prospects/ProspectFilters";
import { Suspense } from "react";
import { SignalType } from "@/lib/types";
import { Download, Filter } from "lucide-react";

interface SearchParams {
  search?: string;
  signal?: string;
  title?: string;
  state?: string;
  minScore?: string;
}

export default async function ProspectsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const filtered = PROSPECTS.filter((p) => {
    if (params.search) {
      const q = params.search.toLowerCase();
      if (
        !p.name.toLowerCase().includes(q) &&
        !p.company.toLowerCase().includes(q) &&
        !p.location.toLowerCase().includes(q) &&
        !p.title.toLowerCase().includes(q)
      ) return false;
    }
    if (params.title && p.title !== params.title) return false;
    if (params.state && p.state !== params.state) return false;
    if (params.minScore && p.intentScore < parseInt(params.minScore)) return false;
    if (params.signal) {
      const hasSignal = p.signals.some(s => s.type === params.signal as SignalType);
      if (!hasSignal) return false;
    }
    return true;
  });

  const highIntent = filtered.filter(p => p.intentScore >= 75).length;
  const activeFilters = Object.values(params).filter(Boolean).length;

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Prospects</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {filtered.length} professionals tracked · {highIntent} high intent
            {activeFilters > 0 && ` · ${activeFilters} filter${activeFilters > 1 ? "s" : ""} active`}
          </p>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <Suspense fallback={<div className="h-20 bg-white rounded-xl border border-slate-200 animate-pulse" />}>
        <ProspectFilters />
      </Suspense>

      {/* Table */}
      <ProspectTable prospects={filtered} />
    </div>
  );
}
