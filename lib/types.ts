export type SignalType =
  | "resume_posted"
  | "profile_updated"
  | "open_to_work"
  | "job_application"
  | "recruiter_contact"
  | "company_layoffs"
  | "company_acquired"
  | "nmls_new_state"
  | "nmls_renewal"
  | "networking_spike"
  | "conference_attendance"
  | "competitor_connections"
  | "production_drop"
  | "company_review_posted";

export type SignalStrength = "high" | "medium" | "low";

export type ProspectStatus = "active" | "contacted" | "converted" | "inactive";

export interface Signal {
  id: string;
  prospectId: string;
  type: SignalType;
  description: string;
  date: string;
  strength: SignalStrength;
  source: string;
  metadata?: Record<string, string>;
}

export interface Prospect {
  id: string;
  name: string;
  title: "Loan Officer" | "Branch Manager" | "Senior Loan Officer" | "Producing Branch Manager";
  company: string;
  companyId: string;
  location: string;
  state: string;
  nmlsId: string;
  yearsExperience: number;
  productionVolumeMM: number; // millions per year
  email: string;
  phone: string;
  linkedinUrl: string;
  intentScore: number; // 0-100
  signals: Signal[];
  lastActivity: string;
  status: ProspectStatus;
  avatar?: string;
}

export interface Company {
  id: string;
  name: string;
  ticker?: string;
  headcount: number;
  tier: "top-10" | "regional" | "community" | "broker";
  recentNews?: string;
  watchlisted: boolean;
}

export interface DashboardMetrics {
  totalProspects: number;
  highIntentCount: number;
  newSignalsToday: number;
  avgIntentScore: number;
  contactedThisWeek: number;
  conversionRate: number;
}

export type SortField = "intentScore" | "name" | "company" | "productionVolumeMM" | "lastActivity" | "yearsExperience";
export type SortDirection = "asc" | "desc";

export interface ProspectFilters {
  search: string;
  titles: string[];
  states: string[];
  intentScoreMin: number;
  intentScoreMax: number;
  signalTypes: SignalType[];
  status: ProspectStatus | "all";
}
