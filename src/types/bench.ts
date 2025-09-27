export interface BenchCandidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  workAuth?: 'US Citizen' | 'Green Card' | 'H1B' | 'OPT' | 'Other';
  primarySkills: string[];
  experienceYears: number;
  resumeUrl?: string;
  availability: 'Available' | 'Interviewing' | 'Placed' | 'Not Available';
  ratePref?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobLead {
  id: string;
  title: string;
  company?: string;
  vendor?: string;
  location?: string;
  remote?: boolean;
  postedAt?: string;
  source: 'scraper' | 'manual';
  sourceUrl?: string;
  skills: string[];
  minExp?: number;
  rate?: string;
  descriptionSnippet?: string;
}

export interface Match {
  id: string;
  candidateId: string;
  jobId: string;
  score: number; // 0-100
  reasons: string[];
  createdAt: string;
}

export interface Submission {
  id: string;
  candidateId: string;
  jobId: string;
  status: 'Draft' | 'Submitted' | 'Client Review' | 'Interview' | 'Offer' | 'Rejected';
  sentVia: 'gmail' | 'm365' | 'manual';
  emailThreadId?: string;
  rtrSigned?: boolean;
  rateConfirmed?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  bodyHtml: string;
  enabled: boolean;
}

export interface BenchReports {
  today: {
    submissions: number;
    interviews: number;
    offers: number;
  };
  week: {
    submissions: number;
    interviews: number;
    offers: number;
  };
  month: {
    submissions: number;
    interviews: number;
    offers: number;
  };
  submissionsTimeline: Array<{
    date: string;
    count: number;
  }>;
  candidatePerformance: Array<{
    candidateId: string;
    candidateName: string;
    submissions: number;
    interviews: number;
    offers: number;
    successRate: number;
  }>;
}