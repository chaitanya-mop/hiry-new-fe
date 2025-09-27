import { BenchCandidate, JobLead, Match, Submission, EmailTemplate, BenchReports } from '../types/bench';

const USE_DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true' || !import.meta.env.VITE_API_URL;
const API_URL = import.meta.env.VITE_API_URL || '';

// Mock data for demo mode
const mockCandidates: BenchCandidate[] = [
  {
    id: 'bc_1',
    name: 'Alex Thompson',
    email: 'alex.thompson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    workAuth: 'US Citizen',
    primarySkills: ['React', 'Node.js', 'TypeScript', 'AWS'],
    experienceYears: 5,
    resumeUrl: 'https://example.com/resume/alex-thompson.pdf',
    availability: 'Available',
    ratePref: '$80-100/hr',
    notes: 'Strong full-stack developer with startup experience',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T14:15:00Z'
  },
  {
    id: 'bc_2',
    name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    phone: '+1 (555) 234-5678',
    location: 'Austin, TX',
    workAuth: 'Green Card',
    primarySkills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    experienceYears: 7,
    resumeUrl: 'https://example.com/resume/maria-garcia.pdf',
    availability: 'Interviewing',
    ratePref: '$90-120/hr',
    notes: 'Backend specialist with fintech experience',
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-22T11:30:00Z'
  },
  {
    id: 'bc_3',
    name: 'David Chen',
    email: 'david.chen@email.com',
    location: 'Remote',
    workAuth: 'H1B',
    primarySkills: ['Java', 'Spring Boot', 'Microservices', 'Kubernetes'],
    experienceYears: 8,
    availability: 'Available',
    ratePref: '$100-130/hr',
    notes: 'Enterprise Java developer, available for remote work',
    createdAt: '2024-01-05T16:45:00Z',
    updatedAt: '2024-01-18T13:20:00Z'
  }
];

const mockJobLeads: JobLead[] = [
  {
    id: 'jl_1',
    title: 'Senior React Developer',
    company: 'TechCorp Inc',
    vendor: 'Randstad',
    location: 'San Francisco, CA',
    remote: true,
    postedAt: '2024-01-22T08:00:00Z',
    source: 'scraper',
    sourceUrl: 'https://example.com/job/123',
    skills: ['React', 'TypeScript', 'Node.js'],
    minExp: 5,
    rate: '$85-110/hr',
    descriptionSnippet: 'Looking for a senior React developer to join our growing team...'
  },
  {
    id: 'jl_2',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    remote: false,
    postedAt: '2024-01-21T14:30:00Z',
    source: 'manual',
    skills: ['Python', 'Django', 'React', 'PostgreSQL'],
    minExp: 4,
    rate: '$75-95/hr',
    descriptionSnippet: 'Join our fast-growing startup as a full stack engineer...'
  },
  {
    id: 'jl_3',
    title: 'Java Backend Developer',
    company: 'Enterprise Solutions',
    vendor: 'Robert Half',
    location: 'Remote',
    remote: true,
    postedAt: '2024-01-20T11:15:00Z',
    source: 'scraper',
    sourceUrl: 'https://example.com/job/456',
    skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
    minExp: 6,
    rate: '$95-125/hr',
    descriptionSnippet: 'Enterprise Java developer needed for microservices architecture...'
  }
];

const mockMatches: Match[] = [
  {
    id: 'm_1',
    candidateId: 'bc_1',
    jobId: 'jl_1',
    score: 92,
    reasons: ['React expertise', 'TypeScript experience', 'Location match'],
    createdAt: '2024-01-22T09:00:00Z'
  },
  {
    id: 'm_2',
    candidateId: 'bc_2',
    jobId: 'jl_2',
    score: 88,
    reasons: ['Python/Django skills', 'Location match', 'Experience level'],
    createdAt: '2024-01-21T15:00:00Z'
  },
  {
    id: 'm_3',
    candidateId: 'bc_3',
    jobId: 'jl_3',
    score: 95,
    reasons: ['Java expertise', 'Microservices experience', 'Remote availability'],
    createdAt: '2024-01-20T12:00:00Z'
  }
];

const mockSubmissions: Submission[] = [
  {
    id: 's_1',
    candidateId: 'bc_1',
    jobId: 'jl_1',
    status: 'Submitted',
    sentVia: 'gmail',
    emailThreadId: 'thread_123',
    rtrSigned: true,
    rateConfirmed: '$95/hr',
    createdAt: '2024-01-22T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z'
  },
  {
    id: 's_2',
    candidateId: 'bc_2',
    jobId: 'jl_2',
    status: 'Interview',
    sentVia: 'm365',
    emailThreadId: 'thread_456',
    rtrSigned: true,
    rateConfirmed: '$85/hr',
    createdAt: '2024-01-21T16:00:00Z',
    updatedAt: '2024-01-23T09:30:00Z'
  }
];

const mockTemplates: EmailTemplate[] = [
  {
    id: 'et_1',
    name: 'Initial Submission',
    subject: 'Candidate Submission: {{candidate.name}} for {{job.title}}',
    bodyHtml: `<p>Hi there,</p>
<p>I have an excellent candidate for your {{job.title}} position:</p>
<p><strong>{{candidate.name}}</strong><br>
Experience: {{candidate.experienceYears}} years<br>
Rate: {{rate}}<br>
Availability: {{candidate.availability}}</p>
<p>Please find the resume attached. Let me know if you'd like to schedule an interview.</p>
<p>Best regards,<br>Your Recruiting Team</p>`,
    enabled: true
  },
  {
    id: 'et_2',
    name: 'Follow Up',
    subject: 'Follow up: {{candidate.name}} for {{job.title}}',
    bodyHtml: `<p>Hi,</p>
<p>Following up on my submission of {{candidate.name}} for the {{job.title}} position.</p>
<p>Have you had a chance to review the resume? I'm happy to provide additional information or schedule a call.</p>
<p>Thanks,<br>Your Recruiting Team</p>`,
    enabled: true
  }
];

const mockReports: BenchReports = {
  today: { submissions: 3, interviews: 1, offers: 0 },
  week: { submissions: 12, interviews: 4, offers: 1 },
  month: { submissions: 45, interviews: 18, offers: 6 },
  submissionsTimeline: [
    { date: '2024-01-15', count: 2 },
    { date: '2024-01-16', count: 3 },
    { date: '2024-01-17', count: 1 },
    { date: '2024-01-18', count: 4 },
    { date: '2024-01-19', count: 2 },
    { date: '2024-01-20', count: 3 },
    { date: '2024-01-21', count: 5 },
    { date: '2024-01-22', count: 3 }
  ],
  candidatePerformance: [
    {
      candidateId: 'bc_1',
      candidateName: 'Alex Thompson',
      submissions: 8,
      interviews: 3,
      offers: 1,
      successRate: 37.5
    },
    {
      candidateId: 'bc_2',
      candidateName: 'Maria Garcia',
      submissions: 6,
      interviews: 2,
      offers: 1,
      successRate: 50.0
    },
    {
      candidateId: 'bc_3',
      candidateName: 'David Chen',
      submissions: 4,
      interviews: 2,
      offers: 0,
      successRate: 50.0
    }
  ]
};

// API Functions
export const listBenchCandidates = async (): Promise<BenchCandidate[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCandidates;
  }
  
  const response = await fetch(`${API_URL}/bench/candidates`);
  return response.json();
};

export const createBenchCandidate = async (candidate: Omit<BenchCandidate, 'id' | 'createdAt' | 'updatedAt'>): Promise<BenchCandidate> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newCandidate: BenchCandidate = {
      ...candidate,
      id: `bc_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    mockCandidates.push(newCandidate);
    return newCandidate;
  }
  
  const response = await fetch(`${API_URL}/bench/candidates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(candidate)
  });
  return response.json();
};

export const updateBenchCandidate = async (id: string, updates: Partial<BenchCandidate>): Promise<BenchCandidate> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockCandidates.findIndex(c => c.id === id);
    if (index >= 0) {
      mockCandidates[index] = { ...mockCandidates[index], ...updates, updatedAt: new Date().toISOString() };
      return mockCandidates[index];
    }
    throw new Error('Candidate not found');
  }
  
  const response = await fetch(`${API_URL}/bench/candidates/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });
  return response.json();
};

export const removeBenchCandidate = async (id: string): Promise<void> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockCandidates.findIndex(c => c.id === id);
    if (index >= 0) {
      mockCandidates.splice(index, 1);
    }
    return;
  }
  
  await fetch(`${API_URL}/bench/candidates/${id}`, {
    method: 'DELETE'
  });
};

export const listJobLeads = async (params?: any): Promise<JobLead[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockJobLeads;
  }
  
  const queryString = params ? new URLSearchParams(params).toString() : '';
  const response = await fetch(`${API_URL}/bench/jobs?${queryString}`);
  return response.json();
};

export const getMatchesForCandidate = async (candidateId: string, params?: any): Promise<{ matches: Match[]; jobs: JobLead[] }> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const candidateMatches = mockMatches.filter(m => m.candidateId === candidateId);
    const matchedJobs = mockJobLeads.filter(job => 
      candidateMatches.some(match => match.jobId === job.id)
    );
    return { matches: candidateMatches, jobs: matchedJobs };
  }
  
  const queryString = params ? new URLSearchParams(params).toString() : '';
  const response = await fetch(`${API_URL}/bench/candidates/${candidateId}/matches?${queryString}`);
  return response.json();
};

export const createSubmission = async (data: {
  candidateId: string;
  jobId: string;
  templateId: string;
  via: 'gmail' | 'm365' | 'manual';
  rate?: string;
  rtrSigned?: boolean;
}): Promise<Submission> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newSubmission: Submission = {
      id: `s_${Date.now()}`,
      candidateId: data.candidateId,
      jobId: data.jobId,
      status: 'Submitted',
      sentVia: data.via,
      emailThreadId: `thread_${Date.now()}`,
      rtrSigned: data.rtrSigned,
      rateConfirmed: data.rate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    mockSubmissions.push(newSubmission);
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('bench_submission_send', { 
      detail: { submission: newSubmission } 
    }));
    
    return newSubmission;
  }
  
  const response = await fetch(`${API_URL}/bench/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const listSubmissions = async (params?: any): Promise<Submission[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockSubmissions;
  }
  
  const queryString = params ? new URLSearchParams(params).toString() : '';
  const response = await fetch(`${API_URL}/bench/submissions?${queryString}`);
  return response.json();
};

export const updateSubmissionStatus = async (id: string, status: Submission['status']): Promise<Submission> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockSubmissions.findIndex(s => s.id === id);
    if (index >= 0) {
      mockSubmissions[index] = { ...mockSubmissions[index], status, updatedAt: new Date().toISOString() };
      return mockSubmissions[index];
    }
    throw new Error('Submission not found');
  }
  
  const response = await fetch(`${API_URL}/bench/submissions/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  return response.json();
};

export const listEmailTemplates = async (): Promise<EmailTemplate[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockTemplates;
  }
  
  const response = await fetch(`${API_URL}/bench/templates`);
  return response.json();
};

export const updateEmailTemplate = async (id: string, patch: Partial<EmailTemplate>): Promise<EmailTemplate> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockTemplates.findIndex(t => t.id === id);
    if (index >= 0) {
      mockTemplates[index] = { ...mockTemplates[index], ...patch };
      return mockTemplates[index];
    }
    throw new Error('Template not found');
  }
  
  const response = await fetch(`${API_URL}/bench/templates/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch)
  });
  return response.json();
};

export const getReports = async (params: {
  dateFrom?: string;
  dateTo?: string;
  granularity?: 'day' | 'week' | 'month';
}): Promise<BenchReports> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('bench_report_export', { 
      detail: { params } 
    }));
    
    return mockReports;
  }
  
  const queryString = new URLSearchParams(params as any).toString();
  const response = await fetch(`${API_URL}/bench/reports?${queryString}`);
  return response.json();
};