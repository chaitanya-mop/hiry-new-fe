export interface User {
  id: string;
  email: string;
  password: string;
  userType: 'job-seeker' | 'employer';
  profile: JobSeekerProfile | EmployerProfile;
  createdAt: string;
  lastLogin: string;
}

export interface JobSeekerProfile {
  firstName: string;
  lastName: string;
  title: string;
  location: string;
  phone: string;
  website?: string;
  summary: string;
  avatar: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  preferences: {
    salaryRange: {
      min: number;
      max: number;
    };
    workType: 'remote' | 'on-site' | 'hybrid';
    availability: 'actively-looking' | 'open-to-opportunities' | 'not-looking';
  };
}

export interface EmployerProfile {
  companyName: string;
  contactName: string;
  industry: string;
  companySize: string;
  location: string;
  website: string;
  description: string;
  logo: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | 'Present';
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'industry';
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  yearsOfExperience: number;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: Partial<User>) => Promise<boolean>;
  logout: () => void;
  updateProfile: (profileData: Partial<JobSeekerProfile | EmployerProfile>) => void;
  isAuthenticated: boolean;
}