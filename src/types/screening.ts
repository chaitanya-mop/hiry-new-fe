export type Difficulty = "EASY" | "MEDIUM" | "HARD";
export type QuestionType = "MCQ" | "CODING" | "CASE";

export interface Skill {
  id: string;
  name: string;
  version: string;
  icon: string;
  weight: number;
  skillLevel: number; // 0-10
  category: 'frontend' | 'backend' | 'fullstack' | 'design' | 'data' | 'devops';
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  avatar: string;
  title: string;
  experience: string;
  location: string;
  status: 'not-started' | 'in-progress' | 'completed';
  invitedAt?: string;
  startedAt?: string;
  completedAt?: string;
}

export interface PriorSkillScore {
  candidateId: string;
  skillId: string;
  score: number;
  completedDate: string;
  testId: string;
}

export interface Question {
  id: string;
  skillId: string;
  type: QuestionType;
  difficulty: Difficulty;
  title: string;
  content: string;
  options?: string[]; // For MCQ
  correctAnswer?: number | string;
  expectedTimeMin: number;
  code?: {
    language: string;
    template: string;
    testCases: TestCase[];
  };
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

export interface Screening {
  id: string;
  title: string;
  clientName: string;
  jobFunction: string;
  dueDate: string;
  duration: number; // minutes
  createdBy: string;
  createdAt: string;
  type: 'ai' | 'expert';
  candidates: string[]; // candidate IDs
  skills: Skill[];
  questions: {
    mcq: string[];
    coding: string[];
    case: string[];
  };
  status: 'draft' | 'active' | 'completed';
}

export interface CodingResult {
  passed: number;
  total: number;
  logs: string[];
  executionTime: number;
  memoryUsage: number;
}

export interface AIChecks {
  originality: number; // 0-1
  efficiencyTier: 'T1' | 'T2' | 'T3' | 'T4';
  copyPasteRisk: number; // 0-1
  structureScore: number; // 0-1
  codeQuality: number; // 0-1
}

export interface CandidateResult {
  candidateId: string;
  skillScores: Record<string, number>;
  overallScore: number;
  badge: 'Beginner' | 'Intermediate' | 'Expert';
  completedAt: string;
  timeSpent: number;
  aiChecks?: Record<string, AIChecks>;
}