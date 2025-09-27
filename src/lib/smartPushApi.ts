import { StateData, City, Zip, Recruiter, Filters, Selection, Template, Campaign, CampaignStats, Activity } from '@/types/smartPush';

const USE_MOCK_API = true;

// Mock data
const mockStates: StateData[] = [
  { state: 'CA', recruiterCount: 23450 },
  { state: 'NY', recruiterCount: 18900 },
  { state: 'TX', recruiterCount: 21300 },
  { state: 'WA', recruiterCount: 9800 },
  { state: 'FL', recruiterCount: 15600 },
  { state: 'IL', recruiterCount: 12400 },
  { state: 'MA', recruiterCount: 8900 },
  { state: 'CO', recruiterCount: 7200 },
  { state: 'GA', recruiterCount: 9100 },
  { state: 'NC', recruiterCount: 6800 },
  { state: 'VA', recruiterCount: 5900 },
  { state: 'OR', recruiterCount: 4200 },
  { state: 'AZ', recruiterCount: 5600 },
  { state: 'UT', recruiterCount: 3400 },
  { state: 'NV', recruiterCount: 2800 }
];

const mockCities: Record<string, City[]> = {
  'CA': [
    { id: 'sf', name: 'San Francisco', state: 'CA', recruiterCount: 8900 },
    { id: 'la', name: 'Los Angeles', state: 'CA', recruiterCount: 6700 },
    { id: 'sd', name: 'San Diego', state: 'CA', recruiterCount: 3200 },
    { id: 'sj', name: 'San Jose', state: 'CA', recruiterCount: 4600 },
    { id: 'oak', name: 'Oakland', state: 'CA', recruiterCount: 1800 }
  ],
  'NY': [
    { id: 'nyc', name: 'New York City', state: 'NY', recruiterCount: 12400 },
    { id: 'buf', name: 'Buffalo', state: 'NY', recruiterCount: 1200 },
    { id: 'roc', name: 'Rochester', state: 'NY', recruiterCount: 800 },
    { id: 'alb', name: 'Albany', state: 'NY', recruiterCount: 600 },
    { id: 'syr', name: 'Syracuse', state: 'NY', recruiterCount: 400 }
  ],
  'TX': [
    { id: 'aus', name: 'Austin', state: 'TX', recruiterCount: 6800 },
    { id: 'hou', name: 'Houston', state: 'TX', recruiterCount: 5900 },
    { id: 'dal', name: 'Dallas', state: 'TX', recruiterCount: 5200 },
    { id: 'sa', name: 'San Antonio', state: 'TX', recruiterCount: 2100 },
    { id: 'fw', name: 'Fort Worth', state: 'TX', recruiterCount: 1300 }
  ]
};

const mockZips: Record<string, Zip[]> = {
  'sf': [
    { code: '94102', cityId: 'sf', recruiterCount: 890 },
    { code: '94103', cityId: 'sf', recruiterCount: 1200 },
    { code: '94104', cityId: 'sf', recruiterCount: 2100 },
    { code: '94105', cityId: 'sf', recruiterCount: 1800 },
    { code: '94107', cityId: 'sf', recruiterCount: 1600 }
  ],
  'la': [
    { code: '90210', cityId: 'la', recruiterCount: 450 },
    { code: '90211', cityId: 'la', recruiterCount: 320 },
    { code: '90212', cityId: 'la', recruiterCount: 680 },
    { code: '90213', cityId: 'la', recruiterCount: 890 },
    { code: '90214', cityId: 'la', recruiterCount: 560 }
  ],
  'nyc': [
    { code: '10001', cityId: 'nyc', recruiterCount: 1200 },
    { code: '10002', cityId: 'nyc', recruiterCount: 980 },
    { code: '10003', cityId: 'nyc', recruiterCount: 1500 },
    { code: '10004', cityId: 'nyc', recruiterCount: 2100 },
    { code: '10005', cityId: 'nyc', recruiterCount: 1800 }
  ]
};

const mockTemplates: Template[] = [
  {
    subject: "Experienced {role} open to roles in {city}, {state}",
    body: `Hi {recruiter_name},

I'm {candidate_name}, an experienced {role} with {experience} years in the field. I'm actively exploring new opportunities in {city}, {state}.

My key skills include: {skills}

I'd love to discuss how my background could benefit your team. You can view my portfolio at {portfolio_url}.

Best regards,
{candidate_name}

---
You received this outreach based on publicly available recruiter contacts. To opt-out, click here.`,
    variant: "A"
  },
  {
    subject: "{role} — {experience} yrs — {state} targets",
    body: `Hello,

I'm reaching out regarding {role} opportunities in {state}. With {experience} years of experience and expertise in {skills}, I'm looking for my next challenge.

Location preference: {city}, {state} (including {zip})

Portfolio: {portfolio_url}

Looking forward to connecting!

{candidate_name}

---
Unsubscribe: This message was sent to publicly listed recruiter contacts. Opt-out available.`,
    variant: "B"
  }
];

// API Functions
export const getStates = async (): Promise<StateData[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockStates;
  }
  
  const response = await fetch('/api/locations/states');
  return response.json();
};

export const getCitiesByState = async (stateCode: string): Promise<City[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockCities[stateCode] || [];
  }
  
  const response = await fetch(`/api/locations/state/${stateCode}/cities`);
  return response.json();
};

export const getZipsByCity = async (cityId: string): Promise<Zip[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockZips[cityId] || [];
  }
  
  const response = await fetch(`/api/locations/city/${cityId}/zips`);
  return response.json();
};

export const searchRecruiters = async (
  selection: Selection, 
  filters: Filters, 
  limit: number = 50, 
  offset: number = 0
): Promise<{ total: number; recruiters: Recruiter[] }> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Calculate mock total based on selections
    let baseCount = 0;
    selection.states.forEach(state => {
      const stateData = mockStates.find(s => s.state === state);
      if (stateData) baseCount += stateData.recruiterCount;
    });
    
    // Apply filter reductions
    let total = baseCount;
    if (filters.industry?.length) total *= 0.3;
    if (filters.role?.length) total *= 0.4;
    if (filters.workMode) total *= 0.6;
    if (filters.companySize) total *= 0.5;
    
    total = Math.floor(total);
    
    const mockRecruiters: Recruiter[] = Array.from({ length: Math.min(limit, 20) }, (_, i) => ({
      id: `rec_${i + offset}`,
      name: `Recruiter ${i + offset + 1}`,
      company: `Company ${i + offset + 1}`,
      email: `recruiter${i + offset + 1}@company.com`,
      cityId: selection.cities[0] || 'sf',
      zip: selection.zips[0] || '94102',
      state: selection.states[0] || 'CA',
      industry: filters.industry?.[0] || 'Technology',
      role: filters.role?.[0] || 'Software Engineer'
    }));
    
    return { total, recruiters: mockRecruiters };
  }
  
  const response = await fetch('/api/recruiters/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ selection, filters, limit, offset })
  });
  return response.json();
};

export const uploadResume = async (file: File): Promise<{ fileId: string; filename: string }> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      fileId: `file_${Date.now()}`,
      filename: file.name
    };
  }
  
  const formData = new FormData();
  formData.append('resume', file);
  
  const response = await fetch('/api/upload-resume', {
    method: 'POST',
    body: formData
  });
  return response.json();
};

export const getTemplates = async (): Promise<Template[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockTemplates;
  }
  
  const response = await fetch('/api/templates');
  return response.json();
};

export const createCampaign = async (campaignData: Omit<Campaign, 'id' | 'createdAt'>): Promise<Campaign> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      id: `cmp_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...campaignData,
      status: 'running'
    };
  }
  
  const response = await fetch('/api/campaigns', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(campaignData)
  });
  return response.json();
};

export const pauseCampaign = async (campaignId: string): Promise<{ status: string }> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { status: 'paused' };
  }
  
  const response = await fetch(`/api/campaigns/${campaignId}/pause`, {
    method: 'POST'
  });
  return response.json();
};

export const resumeCampaign = async (campaignId: string): Promise<{ status: string }> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { status: 'running' };
  }
  
  const response = await fetch(`/api/campaigns/${campaignId}/resume`, {
    method: 'POST'
  });
  return response.json();
};

export const getCampaignStats = async (campaignId: string): Promise<CampaignStats> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const total = Math.floor(Math.random() * 1000 + 500);
    const sent = Math.floor(total * 0.8);
    const delivered = Math.floor(sent * 0.95);
    const opened = Math.floor(delivered * 0.35);
    const replied = Math.floor(opened * 0.12);
    
    return {
      total,
      queued: total - sent,
      sent,
      delivered,
      opened,
      replied,
      bounced: sent - delivered,
      suppressed: Math.floor(total * 0.05)
    };
  }
  
  const response = await fetch(`/api/campaigns/${campaignId}/stats`);
  return response.json();
};

export const getCampaignActivity = async (
  campaignId: string, 
  offset: number = 0, 
  limit: number = 50
): Promise<Activity[]> => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const actions = ['queued', 'sent', 'delivered', 'opened', 'replied', 'bounced', 'suppressed'] as const;
    
    return Array.from({ length: Math.min(limit, 20) }, (_, i) => ({
      id: `act_${i + offset}`,
      time: new Date(Date.now() - (i + offset) * 60000).toISOString(),
      recruiterId: `rec_${i + offset}`,
      action: actions[Math.floor(Math.random() * actions.length)],
      detail: `Action performed for recruiter ${i + offset + 1}`
    }));
  }
  
  const response = await fetch(`/api/campaigns/${campaignId}/activity?offset=${offset}&limit=${limit}`);
  return response.json();
};