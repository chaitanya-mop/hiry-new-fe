import { Post, Comment, CandidateLite, PlaygroundStats, LiveReq, Urgency } from '../types/playground';

const USE_DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true' || !import.meta.env.VITE_API_URL;
const API_URL = import.meta.env.VITE_API_URL || '';

// Mock data for demo mode
const mockPosts: Post[] = [
  {
    id: 'post_1',
    title: 'Urgent: Senior React Developer for Fintech Startup',
    description: `Looking for a **Senior React Developer** to join our fast-growing fintech team.

## Requirements:
- 5+ years React experience
- TypeScript proficiency
- Financial services background preferred
- Available to start within 2 weeks

## What we offer:
- Competitive salary + equity
- Remote-first culture
- Cutting-edge tech stack`,
    skills: ['React', 'TypeScript', 'Node.js', 'Financial Services'],
    location: 'San Francisco, CA',
    remote: true,
    tatHours: 8,
    urgency: 'very-urgent',
    authorId: 'recruiter_1',
    createdAt: '2024-01-22T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z',
    closesAt: '2024-01-22T18:00:00Z',
    status: 'open'
  },
  {
    id: 'post_2',
    title: 'Full Stack Engineer - Healthcare Platform',
    description: `We're building the future of healthcare technology and need a talented full stack engineer.

## Tech Stack:
- React/Next.js frontend
- Node.js/Express backend
- PostgreSQL database
- AWS infrastructure

## Ideal Candidate:
- 4+ years full stack experience
- Healthcare domain knowledge a plus
- Strong problem-solving skills`,
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Healthcare'],
    location: 'Remote',
    remote: true,
    tatHours: 24,
    urgency: 'urgent',
    authorId: 'recruiter_2',
    createdAt: '2024-01-21T14:30:00Z',
    updatedAt: '2024-01-21T14:30:00Z',
    status: 'open'
  },
  {
    id: 'post_3',
    title: 'Python Data Scientist - AI/ML Focus',
    description: `Join our AI team to build next-generation machine learning models.

## Requirements:
- PhD or MS in Computer Science, Statistics, or related field
- 3+ years Python experience
- Experience with TensorFlow/PyTorch
- Strong statistical background

## Projects:
- Recommendation systems
- Natural language processing
- Computer vision applications`,
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Statistics'],
    location: 'New York, NY',
    remote: false,
    tatHours: 72,
    urgency: 'moderate',
    authorId: 'recruiter_3',
    createdAt: '2024-01-20T09:15:00Z',
    updatedAt: '2024-01-20T09:15:00Z',
    status: 'open'
  }
];

const mockComments: Comment[] = [
  {
    id: 'comment_1',
    postId: 'post_1',
    authorId: 'recruiter_2',
    body: 'Great opportunity! I have a few candidates who might be a good fit. Let me check their availability.',
    createdAt: '2024-01-22T11:00:00Z'
  },
  {
    id: 'comment_2',
    postId: 'post_1',
    authorId: 'recruiter_1',
    body: 'Thanks! Looking forward to hearing from you. The client is very eager to move quickly on this one.',
    createdAt: '2024-01-22T11:15:00Z',
    parentId: 'comment_1'
  }
];

const mockCandidates: CandidateLite[] = [
  {
    id: 'candidate_1',
    name: 'Sarah Johnson',
    location: 'San Francisco, CA',
    primarySkills: ['React', 'TypeScript', 'Node.js'],
    experienceYears: 6,
    availability: 'Immediate',
    score: 95,
    onBench: true
  },
  {
    id: 'candidate_2',
    name: 'Michael Chen',
    location: 'Remote',
    primarySkills: ['React', 'JavaScript', 'AWS'],
    experienceYears: 5,
    availability: '2 weeks',
    score: 88,
    onBench: false
  },
  {
    id: 'candidate_3',
    name: 'Emily Rodriguez',
    location: 'Austin, TX',
    primarySkills: ['Python', 'Machine Learning', 'TensorFlow'],
    experienceYears: 4,
    availability: 'Immediate',
    score: 92,
    onBench: true
  }
];

const mockStats: PlaygroundStats = {
  openedToday: 12,
  avgTatHours: 18,
  closingSoon: 3
};

const mockLiveReqs: LiveReq[] = [
  {
    postId: 'post_1',
    promotedAt: '2024-01-22T12:00:00Z',
    expiresAt: '2024-01-22T14:00:00Z',
    promotedBy: 'recruiter_1'
  }
];

// API Functions
export const listPosts = async (params?: { q?: string; urgency?: Urgency | 'all'; page?: number }): Promise<Post[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    let filtered = [...mockPosts];
    
    if (params?.q) {
      const query = params.q.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        post.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }
    
    if (params?.urgency && params.urgency !== 'all') {
      filtered = filtered.filter(post => post.urgency === params.urgency);
    }
    
    return filtered;
  }
  
  const queryString = params ? new URLSearchParams(params as any).toString() : '';
  const response = await fetch(`${API_URL}/playground/posts?${queryString}`);
  return response.json();
};

export const getPost = async (postId: string): Promise<Post | null> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockPosts.find(p => p.id === postId) || null;
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}`);
  if (!response.ok) return null;
  return response.json();
};

export const createPost = async (payload: Omit<Post, 'id' | 'authorId' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Post> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newPost: Post = {
      ...payload,
      id: `post_${Date.now()}`,
      authorId: 'current_user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'open'
    };
    mockPosts.unshift(newPost);
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('pg_post_create', { 
      detail: { postId: newPost.id, urgency: newPost.urgency, tatHours: newPost.tatHours } 
    }));
    
    return newPost;
  }
  
  const response = await fetch(`${API_URL}/playground/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return response.json();
};

export const updatePost = async (postId: string, patch: Partial<Post>): Promise<Post> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockPosts.findIndex(p => p.id === postId);
    if (index >= 0) {
      mockPosts[index] = { ...mockPosts[index], ...patch, updatedAt: new Date().toISOString() };
      return mockPosts[index];
    }
    throw new Error('Post not found');
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch)
  });
  return response.json();
};

export const closePost = async (postId: string): Promise<Post> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockPosts.findIndex(p => p.id === postId);
    if (index >= 0) {
      mockPosts[index] = { ...mockPosts[index], status: 'closed', updatedAt: new Date().toISOString() };
      
      // Fire custom event
      window.dispatchEvent(new CustomEvent('pg_post_close', { 
        detail: { postId, userId: 'current_user' } 
      }));
      
      return mockPosts[index];
    }
    throw new Error('Post not found');
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}/close`, {
    method: 'POST'
  });
  return response.json();
};

export const listComments = async (postId: string): Promise<Comment[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockComments.filter(c => c.postId === postId);
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}/comments`);
  return response.json();
};

export const addComment = async (postId: string, payload: { body: string; parentId?: string }): Promise<Comment> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      postId,
      authorId: 'current_user',
      body: payload.body,
      createdAt: new Date().toISOString(),
      parentId: payload.parentId
    };
    mockComments.push(newComment);
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('pg_comment_add', { 
      detail: { postId, commentId: newComment.id } 
    }));
    
    return newComment;
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return response.json();
};

export const suggestCandidates = async (ctx: { 
  postId?: string; 
  skills?: string[]; 
  location?: string; 
  minExp?: number 
}): Promise<CandidateLite[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('pg_suggestions_view', { 
      detail: { postId: ctx.postId, candidateCount: mockCandidates.length } 
    }));
    
    return mockCandidates.filter(candidate => {
      if (ctx.minExp && candidate.experienceYears < ctx.minExp) return false;
      if (ctx.skills && ctx.skills.length > 0) {
        const hasMatchingSkill = ctx.skills.some(skill => 
          candidate.primarySkills.some(candidateSkill => 
            candidateSkill.toLowerCase().includes(skill.toLowerCase())
          )
        );
        if (!hasMatchingSkill) return false;
      }
      return true;
    });
  }
  
  const response = await fetch(`${API_URL}/playground/suggestions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ctx)
  });
  return response.json();
};

export const getPlaygroundStats = async (): Promise<PlaygroundStats> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockStats;
  }
  
  const response = await fetch(`${API_URL}/playground/stats`);
  return response.json();
};

export const notifyRecruiters = async (postId: string): Promise<{ success: boolean }> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('pg_notify', { 
      detail: { postId, userId: 'current_user' } 
    }));
    
    return { success: true };
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}/notify`, {
    method: 'POST'
  });
  return response.json();
};

export const listLiveReqs = async (): Promise<LiveReq[]> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 150));
    const now = new Date();
    return mockLiveReqs.filter(req => new Date(req.expiresAt) > now);
  }
  
  const response = await fetch(`${API_URL}/playground/live-reqs`);
  return response.json();
};

export const promotePost = async (postId: string): Promise<LiveReq> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 2 * 60 * 60 * 1000); // 2 hours
    
    const liveReq: LiveReq = {
      postId,
      promotedAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      promotedBy: 'current_user'
    };
    
    mockLiveReqs.push(liveReq);
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('pg_live_req_promote', { 
      detail: { postId, expiresAt: liveReq.expiresAt } 
    }));
    
    return liveReq;
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}/promote`, {
    method: 'POST'
  });
  return response.json();
};

export const endLiveReq = async (postId: string): Promise<{ success: boolean }> => {
  if (USE_DEMO_MODE) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockLiveReqs.findIndex(req => req.postId === postId);
    if (index >= 0) {
      mockLiveReqs.splice(index, 1);
    }
    
    // Fire custom event
    window.dispatchEvent(new CustomEvent('pg_live_req_end', { 
      detail: { postId } 
    }));
    
    return { success: true };
  }
  
  const response = await fetch(`${API_URL}/playground/posts/${postId}/live-req`, {
    method: 'DELETE'
  });
  return response.json();
};