import { PROSPECTS, getDashboardMetrics, getRecentSignals } from "@/lib/mock-data";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { IntentScoreChart } from "@/components/dashboard/IntentScoreChart";
import { IntentScoreBadge } from "@/components/prospects/IntentScoreBadge";
import { SignalTypeBadge, SignalStrengthBadge } from "@/components/signals/SignalBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";
import {
  Users,
  Zap,
  TrendingUp,
  Target,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function DashboardPage() {
  const metrics = getDashboardMetrics();
  const recentSignals = getRecentSignals(8);
  const topProspects = [...PROSPECTS].sort((a, b) => b.intentScore - a.intentScore).slice(0, 5);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Mortgage professionals actively seeking new opportunities
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Prospects"
          value={metrics.totalProspects}
          subtitle="Tracked professionals"
          icon={Users}
          iconColor="text-indigo-600"
          iconBg="bg-indigo-50"
          trend="up"
          trendValue="+3 this week"
        />
        <MetricCard
          title="High Intent"
          value={metrics.highIntentCount}
          subtitle="Score ≥ 75 — act now"
          icon={Target}
          iconColor="text-red-600"
          iconBg="bg-red-50"
          trend="up"
          trendValue="+2 since yesterday"
        />
        <MetricCard
          title="New Signals Today"
          value={metrics.newSignalsToday}
          subtitle="Across all sources"
          icon={Zap}
          iconColor="text-amber-600"
          iconBg="bg-amber-50"
          trend="neutral"
          trendValue="Monitoring active"
        />
        <MetricCard
          title="Avg Intent Score"
          value={metrics.avgIntentScore}
          subtitle="Platform average"
          icon={TrendingUp}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-50"
          trend="up"
          trendValue="+5 pts this month"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Top Prospects Table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div>
              <div className="font-semibold text-slate-900 text-sm">Top Prospects</div>
              <div className="text-xs text-slate-500">Ranked by intent score</div>
            </div>
            <Link href="/prospects" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {topProspects.map((prospect) => (
              <Link
                key={prospect.id}
                href={`/prospects/${prospect.id}`}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-xs shrink-0">
                  {prospect.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-900 truncate">{prospect.name}</div>
                  <div className="text-xs text-slate-500 truncate">{prospect.title} · {prospect.company}</div>
                </div>
                <div className="text-xs text-slate-500 hidden sm:block w-20 text-right">{prospect.location}</div>
                <div className="text-xs text-slate-500 hidden md:block w-16 text-right">{formatCurrency(prospect.productionVolumeMM)}/yr</div>
                <IntentScoreBadge score={prospect.intentScore} />
              </Link>
            ))}
          </div>
        </div>

        {/* Intent Score Distribution */}
        <IntentScoreChart />
      </div>

      {/* Recent Signals */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <div className="font-semibold text-slate-900 text-sm">Recent Signals</div>
            <div className="text-xs text-slate-500">Latest detected intent activity</div>
          </div>
          <Link href="/signals" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
            Signal feed <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-slate-50">
          {recentSignals.map((signal) => (
            <div key={signal.id} className="flex items-start gap-3 px-5 py-3.5">
              <SignalTypeBadge type={signal.type} showLabel={false} />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-slate-900">
                  <Link href={`/prospects/${signal.prospectId}`} className="hover:text-indigo-600">
                    {signal.prospectName}
                  </Link>
                  <span className="text-slate-400 font-normal"> · {signal.prospectTitle}</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5 line-clamp-1">{signal.description}</div>
                <div className="text-xs text-slate-400 mt-0.5">{signal.source}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <SignalStrengthBadge strength={signal.strength} />
                <span className="text-xs text-slate-400 w-14 text-right">{formatDate(signal.date)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Sources Status */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="font-semibold text-slate-900 text-sm mb-3">Data Sources</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            "LinkedIn", "Indeed", "ZipRecruiter", "MortgageJobs.com",
            "NMLS Registry", "Glassdoor",
          ].map((source) => (
            <div key={source} className="flex items-center gap-2 text-xs text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>{source}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
