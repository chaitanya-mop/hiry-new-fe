import { User, JobSeekerProfile, EmployerProfile } from '../types/auth';

export const createDemoUsers = () => {
  const demoJobSeekerProfile: JobSeekerProfile = {
    firstName: 'Sarah',
    lastName: 'Johnson',
    title: 'Senior Product Designer',
    location: 'San Francisco, CA',
    phone: '+1 (555) 123-4567',
    website: 'www.sarahjohnson.design',
    summary: 'Passionate product designer with 8+ years of experience creating user-centered digital experiences. I specialize in design systems, user research, and cross-functional collaboration.',
    avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    experience: [
      {
        id: '1',
        title: 'Senior Product Designer',
        company: 'TechCorp',
        location: 'San Francisco, CA',
        startDate: '2021-01',
        endDate: 'Present',
        description: 'Lead design for core product features, manage design system, and collaborate with engineering and product teams.'
      },
      {
        id: '2',
        title: 'Product Designer',
        company: 'StartupXYZ',
        location: 'San Francisco, CA',
        startDate: '2018-06',
        endDate: '2020-12',
        description: 'Designed mobile and web experiences for fintech startup. Conducted user research and usability testing.'
      }
    ],
    education: [
      {
        id: '1',
        degree: 'Bachelor of Arts - BA, Graphic Design',
        school: 'University of California, Berkeley',
        startDate: '2014',
        endDate: '2018'
      }
    ],
    skills: [
      { id: '1', name: 'User Experience Design', category: 'technical', level: 'Expert', yearsOfExperience: 8 },
      { id: '2', name: 'Product Design', category: 'technical', level: 'Expert', yearsOfExperience: 8 },
      { id: '3', name: 'Figma', category: 'technical', level: 'Advanced', yearsOfExperience: 6 },
      { id: '4', name: 'User Research', category: 'technical', level: 'Advanced', yearsOfExperience: 7 },
      { id: '5', name: 'Design Systems', category: 'technical', level: 'Advanced', yearsOfExperience: 5 },
      { id: '6', name: 'Leadership', category: 'soft', level: 'Advanced', yearsOfExperience: 4 }
    ],
    preferences: {
      salaryRange: { min: 150000, max: 200000 },
      workType: 'hybrid',
      availability: 'open-to-opportunities'
    }
  };

  const demoEmployerProfile: EmployerProfile = {
    companyName: 'TechCorp Solutions',
    contactName: 'Michael Chen',
    industry: 'Technology',
    companySize: '201-500',
    location: 'San Francisco, CA',
    website: 'https://www.techcorp.com',
    description: 'Leading technology company focused on innovative software solutions for enterprise clients.',
    logo: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  };

  const demoUsers: User[] = [
    {
      id: 'demo-job-seeker',
      email: 'demo@jobseeker.com',
      password: 'demo123',
      userType: 'job-seeker',
      profile: demoJobSeekerProfile,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    },
    {
      id: 'demo-employer',
      email: 'demo@employer.com',
      password: 'demo123',
      userType: 'employer',
      profile: demoEmployerProfile,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }
  ];

  // Initialize demo users in localStorage if not already present
  const existingUsers = JSON.parse(localStorage.getItem('hiry_users') || '[]');
  if (existingUsers.length === 0) {
    localStorage.setItem('hiry_users', JSON.stringify(demoUsers));
  }
};