export type StateCode = string;

export interface City {
  id: string;
  name: string;
  state: StateCode;
  recruiterCount: number;
}

export interface Zip {
  code: string;
  cityId: string;
  recruiterCount: number;
}

export interface Recruiter {
  id: string;
  name: string;
  company?: string;
  email?: string;
  cityId: string;
  zip?: string;
  state: StateCode;
  industry?: string;
  role?: string;
}

export interface Filters {
  industry?: string[];
  role?: string[];
  minExp?: number;
  maxExp?: number;
  workMode?: "remote" | "hybrid" | "onsite";
  companySize?: "S" | "M" | "L" | "XL";
  keywords?: string[];
}

export interface Selection {
  states: StateCode[];
  cities: string[];
  zips: string[];
}

export interface Template {
  subject: string;
  body: string;
  variant?: "A" | "B";
}

export interface Throttle {
  dailyCap: number;
  perDomainPerHour: number;
  cooldownDays: number;
}

export interface Compliance {
  canSpamFooter: boolean;
  useSuppressionList: boolean;
}

export interface Campaign {
  id: string;
  createdAt: string;
  selection: Selection;
  filters: Filters;
  templates: Template[];
  channels: {
    email: boolean;
    ats: boolean;
    inmail: boolean;
  };
  throttle: Throttle;
  compliance: Compliance;
  status: "draft" | "running" | "paused" | "completed";
}

export interface CampaignStats {
  total: number;
  queued: number;
  sent: number;
  delivered: number;
  opened: number;
  replied: number;
  bounced: number;
  suppressed: number;
}

export interface Activity {
  id: string;
  time: string;
  recruiterId: string;
  action: "queued" | "sent" | "delivered" | "opened" | "replied" | "bounced" | "suppressed";
  detail?: string;
}

export interface StateData {
  state: StateCode;
  recruiterCount: number;
}