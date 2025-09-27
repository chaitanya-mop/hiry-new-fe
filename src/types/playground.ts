export type Urgency = 'very-urgent' | 'urgent' | 'moderate' | 'sometime';

export interface Post {
  id: string;
  title: string;
  description: string;      // markdown allowed
  skills: string[];
  location?: string;
  remote?: boolean;
  tatHours: number;         // turnaround time commitment
  urgency: Urgency;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  closesAt?: string;
  status: 'open' | 'closing-soon' | 'closed';
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  body: string;
  createdAt: string;
  parentId?: string;
}

export interface CandidateLite {
  id: string;
  name: string;
  location?: string;
  primarySkills: string[];
  experienceYears: number;
  availability: 'Immediate' | '2 weeks' | '30 days';
  score?: number;
  onBench?: boolean;
}

export interface PlaygroundStats {
  openedToday: number;
  avgTatHours: number;
  closingSoon: number;
}

export interface LiveReq {
  postId: string;
  promotedAt: string;
  expiresAt: string;
  promotedBy: string;
}