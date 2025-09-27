import { Skill, Candidate, Question, Screening, CodingResult, AIChecks, PriorSkillScore } from '../types/screening';

const USE_MOCK_API = true;

// Mock data
const mockSkills: Skill[] = [
  { id: 'react', name: 'React', version: '18.3', icon: '⚛️', weight: 25, skillLevel: 8, category: 'frontend' },
  { id: 'angular', name: 'Angular', version: '17.0', icon: '🅰️', weight: 20, skillLevel: 7, category: 'frontend' },
  { id: 'nodejs', name: 'Node.js', version: '20.0', icon: '🟢', weight: 20, skillLevel: 6, category: 'backend' },
  { id: 'javascript', name: 'JavaScript', version: 'ES2023', icon: '🟨', weight: 15, skillLevel: 9, category: 'frontend' },
  { id: 'express', name: 'Express', version: '4.18', icon: '🚀', weight: 10, skillLevel: 5, category: 'backend' },
  { id: 'typescript', name: 'TypeScript', version: '5.0', icon: '🔷', weight: 0, skillLevel: 8, category: 'frontend' },
  { id: 'python', name: 'Python', version: '3.11', icon: '🐍', weight: 0, skillLevel: 7, category: 'backend' },
  { id: 'aws', name: 'AWS', version: 'Latest', icon: '☁️', weight: 0, skillLevel: 6, category: 'devops' },
  { id: 'figma', name: 'Figma', version: 'Latest', icon: '🎨', weight: 0, skillLevel: 8, category: 'design' },
  { id: 'sql', name: 'SQL', version: 'ANSI', icon: '🗄️', weight: 0, skillLevel: 7, category: 'data' }
];

const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    title: 'Senior Frontend Developer',
    experience: '8 years',
    location: 'San Francisco, CA',
    status: 'not-started'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    title: 'Full Stack Developer',
    experience: '6 years',
    location: 'Seattle, WA',
    status: 'completed'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@email.com',
    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    title: 'React Developer',
    experience: '4 years',
    location: 'Austin, TX',
    status: 'in-progress'
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.kim@email.com',
    avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    title: 'Backend Developer',
    experience: '5 years',
    location: 'Remote',
    status: 'not-started'
  }
];

const mockQuestions: Question[] = [
  {
    id: 'q1',
    skillId: 'react',
    type: 'mcq',
    difficulty: 'medium',
    title: 'React Hooks',
    content: 'What is the primary purpose of React hooks?',
    options: [
      'To replace class components entirely',
      'To allow state and lifecycle features in functional components',
      'To improve performance of React applications',
      'To handle routing in React applications'
    ],
    correctAnswer: 1,
    expectedTimeMin: 2
  },
  {
    id: 'q2',
    skillId: 'javascript',
    type: 'coding',
    difficulty: 'hard',
    title: 'Array Manipulation',
    content: 'Implement a function that flattens a nested array',
    expectedTimeMin: 15,
    code: {
      language: 'javascript',
      template: 'function flattenArray(arr) {\n  // Your code here\n}',
      testCases: [
        { input: '[1, [2, 3], [4, [5, 6]]]', expectedOutput: '[1, 2, 3, 4, 5, 6]', description: 'Nested array' },
        { input: '[1, 2, 3]', expectedOutput: '[1, 2, 3]', description: 'Flat array' }
      ]
    }
  }
];

const mockPriorScores: PriorSkillScore[] = [
  {
    candidateId: '2',
    skillId: 'react',
    score: 85,
    completedDate: '2024-01-15',
    testId: 'test_123'
  }
];

// API Functions
export const getSkillsSuggestions = async (jobId?: string): Promise<Skill[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockSkills.filter(skill => skill.weight > 0);
  }
  
  const response = await fetch(`/api/skills?suggestForJobId=${jobId || ''}`);
  return response.json();
};

export const getAllSkills = async (): Promise<Skill[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockSkills;
  }
  
  const response = await fetch('/api/skills');
  return response.json();
};

export const getCandidates = async (jobId?: string): Promise<Candidate[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockCandidates;
  }
  
  const response = await fetch(`/api/candidates?jobId=${jobId || ''}`);
  return response.json();
};

export const getPriorScores = async (candidateId: string): Promise<PriorSkillScore[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockPriorScores.filter(score => score.candidateId === candidateId);
  }
  
  const response = await fetch(`/api/prior-scores?candidateId=${candidateId}`);
  return response.json();
};

export const getQuestions = async (skillId: string, type?: string, difficulty?: string): Promise<Question[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockQuestions.filter(q => 
      q.skillId === skillId && 
      (!type || q.type === type) && 
      (!difficulty || q.difficulty === difficulty)
    );
  }
  
  const response = await fetch(`/api/questions?skillId=${skillId}&type=${type || ''}&difficulty=${difficulty || ''}`);
  return response.json();
};

export const createScreening = async (screeningData: Partial<Screening>): Promise<{ id: string }> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return { id: `scr_${Date.now()}` };
  }
  
  const response = await fetch('/api/screenings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(screeningData)
  });
  return response.json();
};

export const sendCandidateInvites = async (screeningId: string, candidateIds: string[], message: string): Promise<{ success: boolean }> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return { success: true };
  }
  
  const response = await fetch('/api/screenings/invite', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ screeningId, candidateIds, message })
  });
  return response.json();
};

export const getTestReports = async (screeningId: string): Promise<any[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      {
        candidateId: '1',
        candidateName: 'Sarah Johnson',
        overallScore: 87,
        skillScores: [
          { skillName: 'React', score: 92, level: 'Expert' },
          { skillName: 'JavaScript', score: 85, level: 'Advanced' }
        ],
        completedAt: '2024-01-22T10:30:00Z',
        timeSpent: 78,
        badge: 'Expert'
      }
    ];
  }
  
  const response = await fetch(`/api/screenings/${screeningId}/reports`);
  return response.json();
};

export const updateSchedule = async (scheduleData: any): Promise<{ success: boolean }> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  }
  
  const response = await fetch('/api/schedule', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(scheduleData)
  });
  return response.json();
};
export const runCode = async (code: string, language: string, testCases: any[]): Promise<CodingResult> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    const passed = Math.floor(Math.random() * testCases.length) + 1;
    return {
      passed,
      total: testCases.length,
      logs: [
        'Test case 1: PASSED',
        'Test case 2: PASSED',
        'Test case 3: FAILED - Expected [1,2,3] but got [1,2]',
        'Execution completed'
      ],
      executionTime: Math.random() * 1000 + 100,
      memoryUsage: Math.random() * 50 + 10
    };
  }
  
  const response = await fetch('/api/run-code', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, language, testCases })
  });
  return response.json();
};

export const getAIChecks = async (code: string, language: string): Promise<AIChecks> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      originality: Math.random() * 0.3 + 0.7, // 0.7-1.0
      efficiencyTier: ['T1', 'T2', 'T3'][Math.floor(Math.random() * 3)] as any,
      copyPasteRisk: Math.random() * 0.3, // 0-0.3
      structureScore: Math.random() * 0.3 + 0.7, // 0.7-1.0
      codeQuality: Math.random() * 0.3 + 0.7 // 0.7-1.0
    };
  }
  
  const response = await fetch('/api/ai-checks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, language })
  });
  return response.json();
};

export const getScreening = async (id: string): Promise<Screening | null> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      id,
      title: 'Frontend Developer Assessment',
      clientName: 'TechCorp Solutions',
      jobFunction: 'Frontend Development',
      dueDate: '2024-02-15',
      duration: 90,
      createdBy: 'employer-1',
      createdAt: '2024-01-20',
      type: 'ai',
      candidates: ['1', '2', '3'],
      skills: mockSkills.filter(s => s.weight > 0),
      questions: {
        mcq: ['q1'],
        coding: ['q2'],
        case: []
      },
      status: 'active'
    };
  }
  
  const response = await fetch(`/api/screenings/${id}`);
  if (!response.ok) return null;
  return response.json();
};