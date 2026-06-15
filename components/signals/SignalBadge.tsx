import { SignalType, SignalStrength } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  FileText,
  UserCheck,
  BriefcaseBusiness,
  TrendingDown,
  Building2,
  Globe,
  Calendar,
  Users,
  MessageSquare,
  RefreshCw,
  Flame,
  Star,
} from "lucide-react";

const SIGNAL_CONFIG: Record<SignalType, {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bg: string;
}> = {
  resume_posted: { label: "Resume Posted", icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50" },
  profile_updated: { label: "Profile Updated", icon: UserCheck, color: "text-blue-600", bg: "bg-blue-50" },
  open_to_work: { label: "Open to Work", icon: Star, color: "text-emerald-600", bg: "bg-emerald-50" },
  job_application: { label: "Job Application", icon: BriefcaseBusiness, color: "text-purple-600", bg: "bg-purple-50" },
  recruiter_contact: { label: "Recruiter Contact", icon: MessageSquare, color: "text-cyan-600", bg: "bg-cyan-50" },
  company_layoffs: { label: "Company Layoffs", icon: TrendingDown, color: "text-red-600", bg: "bg-red-50" },
  company_acquired: { label: "M&A Activity", icon: Building2, color: "text-orange-600", bg: "bg-orange-50" },
  nmls_new_state: { label: "NMLS New State", icon: Globe, color: "text-violet-600", bg: "bg-violet-50" },
  nmls_renewal: { label: "NMLS Renewal", icon: RefreshCw, color: "text-slate-600", bg: "bg-slate-100" },
  networking_spike: { label: "Networking Spike", icon: Users, color: "text-pink-600", bg: "bg-pink-50" },
  conference_attendance: { label: "Conference", icon: Calendar, color: "text-amber-600", bg: "bg-amber-50" },
  competitor_connections: { label: "Competitor Connections", icon: Flame, color: "text-rose-600", bg: "bg-rose-50" },
  production_drop: { label: "Production Drop", icon: TrendingDown, color: "text-red-600", bg: "bg-red-50" },
  company_review_posted: { label: "Review Posted", icon: MessageSquare, color: "text-slate-600", bg: "bg-slate-100" },
};

const STRENGTH_CONFIG: Record<SignalStrength, { label: string; color: string }> = {
  high: { label: "High", color: "text-red-600 bg-red-50 border-red-200" },
  medium: { label: "Medium", color: "text-amber-600 bg-amber-50 border-amber-200" },
  low: { label: "Low", color: "text-slate-500 bg-slate-50 border-slate-200" },
};

interface SignalBadgeProps {
  type: SignalType;
  showLabel?: boolean;
  size?: "sm" | "md";
}

export function SignalTypeBadge({ type, showLabel = true, size = "md" }: SignalBadgeProps) {
  const config = SIGNAL_CONFIG[type];
  const Icon = config.icon;
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-md font-medium",
      size === "sm" ? "text-xs px-1.5 py-0.5" : "text-xs px-2 py-1",
      config.bg, config.color
    )}>
      <Icon className="w-3 h-3 shrink-0" />
      {showLabel && config.label}
    </span>
  );
}

interface StrengthBadgeProps {
  strength: SignalStrength;
}

export function SignalStrengthBadge({ strength }: StrengthBadgeProps) {
  const config = STRENGTH_CONFIG[strength];
  return (
    <span className={cn(
      "inline-flex items-center text-xs px-2 py-0.5 rounded-full border font-medium",
      config.color
    )}>
      {config.label}
    </span>
  );
}

export function getSignalIcon(type: SignalType) {
  return SIGNAL_CONFIG[type]?.icon;
}

export function getSignalConfig(type: SignalType) {
  return SIGNAL_CONFIG[type];
}
