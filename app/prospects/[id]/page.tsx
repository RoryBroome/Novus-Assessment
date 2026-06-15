import { PROSPECTS } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { formatCurrency, formatDate, formatFullDate, getIntentLevel } from "@/lib/utils";
import { IntentScoreBadge } from "@/components/prospects/IntentScoreBadge";
import { SignalTypeBadge, SignalStrengthBadge, getSignalConfig } from "@/components/signals/SignalBadge";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  Link2,
  ExternalLink,
  Building2,
  MapPin,
  Award,
  DollarSign,
  Hash,
  Clock,
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const prospect = PROSPECTS.find(p => p.id === id);
  if (!prospect) return { title: "Not Found" };
  return { title: `${prospect.name} — Novus Intent Platform` };
}

export default async function ProspectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const prospect = PROSPECTS.find(p => p.id === id);
  if (!prospect) notFound();

  const level = getIntentLevel(prospect.intentScore);
  const sortedSignals = [...prospect.signals].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const levelColors = {
    high: "border-red-300 bg-red-50",
    medium: "border-amber-300 bg-amber-50",
    low: "border-slate-300 bg-slate-50",
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Back */}
      <Link href="/prospects" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors w-fit">
        <ArrowLeft className="w-4 h-4" />
        Back to prospects
      </Link>

      {/* Header Card */}
      <div className={`bg-white rounded-xl border-2 p-6 ${levelColors[level]}`}>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg shrink-0">
              {prospect.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{prospect.name}</h1>
              <div className="text-slate-600 mt-0.5">{prospect.title}</div>
              <div className="flex items-center gap-1.5 mt-1 text-sm text-slate-500">
                <Building2 className="w-3.5 h-3.5" />
                {prospect.company}
                <span className="text-slate-300">·</span>
                <MapPin className="w-3.5 h-3.5" />
                {prospect.location}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <IntentScoreBadge score={prospect.intentScore} size="md" />
            <div className="text-xs text-slate-500">
              Last activity {formatDate(prospect.lastActivity)}
            </div>
          </div>
        </div>

        {/* Contact Actions */}
        <div className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-slate-200">
          <a
            href={`mailto:${prospect.email}`}
            className="flex items-center gap-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors px-4 py-2 rounded-lg"
          >
            <Mail className="w-4 h-4" />
            Send Email
          </a>
          <a
            href={`tel:${prospect.phone}`}
            className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors px-4 py-2 rounded-lg"
          >
            <Phone className="w-4 h-4" />
            {prospect.phone}
          </a>
          <a
            href={prospect.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors px-4 py-2 rounded-lg"
          >
            <Link2 className="w-4 h-4 text-blue-600" />
            LinkedIn Profile
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Stats */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <div className="font-semibold text-slate-900 text-sm">Professional Details</div>
          <div className="space-y-3">
            <StatRow icon={DollarSign} label="Annual Production" value={formatCurrency(prospect.productionVolumeMM) + "/yr"} />
            <StatRow icon={Award} label="Experience" value={`${prospect.yearsExperience} years`} />
            <StatRow icon={Hash} label="NMLS ID" value={`#${prospect.nmlsId}`} />
            <StatRow icon={Building2} label="Current Employer" value={prospect.company} />
            <StatRow icon={MapPin} label="Location" value={prospect.location} />
            <StatRow icon={Clock} label="Last Signal" value={formatDate(prospect.lastActivity)} />
          </div>

          <div className="pt-4 border-t border-slate-100">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Signal Summary</div>
            <div className="flex items-center gap-3 text-sm">
              <div className="text-center">
                <div className="font-bold text-red-600">{prospect.signals.filter(s => s.strength === "high").length}</div>
                <div className="text-xs text-slate-500">High</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-amber-600">{prospect.signals.filter(s => s.strength === "medium").length}</div>
                <div className="text-xs text-slate-500">Medium</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-slate-500">{prospect.signals.filter(s => s.strength === "low").length}</div>
                <div className="text-xs text-slate-500">Low</div>
              </div>
              <div className="ml-auto text-center">
                <div className="font-bold text-slate-900">{prospect.signals.length}</div>
                <div className="text-xs text-slate-500">Total</div>
              </div>
            </div>
          </div>
        </div>

        {/* Signal Timeline */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="font-semibold text-slate-900 text-sm mb-4">Signal Timeline</div>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-100" />
            <div className="space-y-4">
              {sortedSignals.map((signal, idx) => {
                const config = getSignalConfig(signal.type);
                const Icon = config.icon;
                return (
                  <div key={signal.id} className="flex gap-4 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 relative z-10 ${config.bg}`}>
                      <Icon className={`w-4 h-4 ${config.color}`} />
                    </div>
                    <div className="flex-1 min-w-0 pb-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <SignalTypeBadge type={signal.type} size="sm" />
                        <SignalStrengthBadge strength={signal.strength} />
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{signal.description}</p>
                      <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-400">
                        <span className="font-medium text-slate-500">{signal.source}</span>
                        <span>·</span>
                        <span>{formatFullDate(signal.date)}</span>
                        <span className="text-slate-300">({formatDate(signal.date)})</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-7 h-7 rounded-md bg-slate-100 flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5 text-slate-500" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-slate-500">{label}</div>
        <div className="text-sm font-medium text-slate-800 truncate">{value}</div>
      </div>
    </div>
  );
}
