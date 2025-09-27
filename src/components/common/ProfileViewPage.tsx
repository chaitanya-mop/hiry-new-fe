import React from 'react';
import { ArrowLeft, MapPin, Briefcase, GraduationCap, Star, UserPlus, MessageSquare, Mail, Phone, Globe, Calendar, Award, Users, Building, ExternalLink } from 'lucide-react';

interface ProfileViewPageProps {
  profileId: string | null;
  onBack: () => void;
}

const ProfileViewPage: React.FC<ProfileViewPageProps> = ({ profileId, onBack }) => {
  // Mock profile data - in a real app, this would be fetched based on profileId
  const getProfileData = (id: string | null) => {
    const profiles: Record<string, any> = {
      '1': {
        name: 'Jennifer Liu',
        title: 'Product Manager at Meta',
        avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        company: 'Meta',
        location: 'Menlo Park, California, United States',
        connections: 847,
        mutualConnections: 12,
        email: 'jennifer.liu@meta.com',
        phone: '+1 (555) 234-5678',
        website: 'www.jenniferliu.com',
        summary: 'Experienced Product Manager with 6+ years building consumer-facing products at scale. Currently leading product strategy for Meta\'s core social features, focusing on user engagement and community building.',
        coverImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200&h=300&fit=crop'
      },
      '2': {
        name: 'Michael Torres',
        title: 'Senior Developer at Netflix',
        avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        company: 'Netflix',
        location: 'Los Gatos, California, United States',
        connections: 623,
        mutualConnections: 8,
        email: 'michael.torres@netflix.com',
        phone: '+1 (555) 345-6789',
        website: 'www.michaeltorres.dev',
        summary: 'Full-stack engineer passionate about building scalable streaming infrastructure. Leading backend development for Netflix\'s recommendation engine and content delivery systems.',
        coverImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200&h=300&fit=crop'
      },
      '3': {
        name: 'Emily Watson',
        title: 'Design Lead at Figma',
        avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        company: 'Figma',
        location: 'San Francisco, California, United States',
        connections: 1205,
        mutualConnections: 15,
        email: 'emily.watson@figma.com',
        phone: '+1 (555) 456-7890',
        website: 'www.emilywatson.design',
        summary: 'Design leader with 10+ years of experience building design tools and systems. Currently leading the design team at Figma, focusing on collaborative design workflows and developer handoff.',
        coverImage: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200&h=300&fit=crop'
      },
      'company-1': {
        name: 'TechCorp Solutions',
        type: 'company',
        logo: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        industry: 'Technology',
        size: '201-500 employees',
        location: 'San Francisco, California, United States',
        founded: '2015',
        website: 'www.techcorp.com',
        followers: 12500,
        employees: 350,
        openJobs: 23,
        summary: 'TechCorp Solutions is a leading technology company focused on innovative software solutions for enterprise clients. We specialize in cloud computing, AI/ML, and digital transformation services.',
        specialties: ['Cloud Computing', 'Artificial Intelligence', 'Digital Transformation', 'Enterprise Software', 'Data Analytics'],
        coverImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200&h=300&fit=crop'
      },
      'company-2': {
        name: 'Meta',
        type: 'company',
        logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        industry: 'Technology',
        size: '10,000+ employees',
        location: 'Menlo Park, California, United States',
        founded: '2004',
        website: 'www.meta.com',
        followers: 8900000,
        employees: 77805,
        openJobs: 892,
        summary: 'Meta builds technologies that help people connect, find communities, and grow businesses. Our products enable more than 3 billion people around the world to share ideas, offer support and make a difference.',
        specialties: ['Social Media', 'Virtual Reality', 'Augmented Reality', 'Artificial Intelligence', 'Machine Learning'],
        coverImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200&h=300&fit=crop'
      }
    };

    return profiles[id || '1'] || profiles['1'];
  };

  const profile = getProfileData(profileId);

  // If it's a company profile, render company layout
  if (profile.type === 'company') {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Network
        </button>

        {/* Company Header */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-primary-500 to-blue-600 relative">
            <img
              src={profile.coverImage}
              alt="Company cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-16 left-8">
              <img
                src={profile.logo}
                alt={profile.name}
                className="w-32 h-32 rounded-lg border-4 border-white shadow-lg"
              />
            </div>
          </div>

          <div className="pt-20 pb-8 px-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                <p className="text-xl text-gray-700 mt-2">{profile.industry}</p>
                <div className="flex items-center space-x-4 mt-3 text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {profile.location}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {profile.employees.toLocaleString()} employees
                  </span>
                  <span className="flex items-center">
                    <Building className="w-4 h-4 mr-1" />
                    Founded {profile.founded}
                  </span>
                </div>

                <div className="flex items-center space-x-6 mt-4 text-sm">
                  <span className="flex items-center text-blue-600">
                    <Users className="w-4 h-4 mr-1" />
                    {(profile.followers / 1000000).toFixed(1)}M followers
                  </span>
                  <span className="flex items-center text-green-600">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {profile.openJobs} open jobs
                  </span>
                  {profile.website && (
                    <a 
                      href={`https://${profile.website}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
                    >
                      <Globe className="w-4 h-4 mr-1" />
                      {profile.website}
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center">
                  <UserPlus className="w-5 h-5 mr-2" />
                  Follow
                </button>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Message
                </button>
                <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  More
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About {profile.name}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{profile.summary}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Company Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Industry:</span>
                      <span className="text-gray-900">{profile.industry}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Company size:</span>
                      <span className="text-gray-900">{profile.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Founded:</span>
                      <span className="text-gray-900">{profile.founded}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Headquarters:</span>
                      <span className="text-gray-900">{profile.location}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.specialties.map((specialty: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Open Jobs */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Open Positions</h2>
              <div className="space-y-4">
                {[
                  { title: 'Senior Product Manager', location: 'San Francisco, CA', type: 'Full-time', posted: '2 days ago' },
                  { title: 'Frontend Developer', location: 'Remote', type: 'Full-time', posted: '1 week ago' },
                  { title: 'UX Designer', location: 'San Francisco, CA', type: 'Full-time', posted: '3 days ago' }
                ].map((job, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {job.location}
                      </span>
                      <span className="flex items-center">
                        <Briefcase className="w-4 h-4 mr-1" />
                        {job.type}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {job.posted}
                      </span>
                    </div>
                    <button className="mt-3 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                      Apply Now
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Company Updates */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Updates</h2>
              <div className="space-y-6">
                {[
                  {
                    content: 'Excited to announce our new AI breakthrough that will revolutionize how we approach software development.',
                    timestamp: '2 days ago',
                    likes: 1240,
                    comments: 89
                  },
                  {
                    content: 'Join us at TechConf 2024! Our team will be presenting the latest innovations in cloud computing.',
                    timestamp: '1 week ago',
                    likes: 856,
                    comments: 45
                  }
                ].map((update, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex items-start space-x-3">
                      <img
                        src={profile.logo}
                        alt={profile.name}
                        className="w-10 h-10 rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium text-gray-900">{profile.name}</h4>
                          <span className="text-sm text-gray-500">• {update.timestamp}</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-3">{update.content}</p>
                        <div className="flex items-center space-x-6 text-sm text-gray-600">
                          <button className="hover:text-primary-600 transition-colors">
                            {update.likes} likes
                          </button>
                          <button className="hover:text-primary-600 transition-colors">
                            {update.comments} comments
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Company Sidebar */}
          <div className="space-y-6">
            {/* Company Stats */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Company Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Employees</span>
                  <span className="font-medium text-gray-900">{profile.employees.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Followers</span>
                  <span className="font-medium text-gray-900">{(profile.followers / 1000000).toFixed(1)}M</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Open Jobs</span>
                  <span className="font-medium text-gray-900">{profile.openJobs}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Founded</span>
                  <span className="font-medium text-gray-900">{profile.founded}</span>
                </div>
              </div>
            </div>

            {/* Similar Companies */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Similar Companies</h3>
              <div className="space-y-3">
                {['Google', 'Apple', 'Microsoft'].map((companyName, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                      <Building className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 hover:text-primary-600 cursor-pointer">
                        {companyName}
                      </p>
                      <p className="text-xs text-gray-500">Technology</p>
                    </div>
                    <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Employees */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">People at {profile.name}</h3>
              <div className="space-y-3">
                {[
                  { name: 'Jennifer Liu', title: 'Product Manager', avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
                  { name: 'Michael Torres', title: 'Senior Developer', avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
                  { name: 'Emily Watson', title: 'Design Lead', avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' }
                ].map((employee, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <img
                      src={employee.avatar}
                      alt={employee.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 hover:text-primary-600 cursor-pointer">
                        {employee.name}
                      </p>
                      <p className="text-xs text-gray-500">{employee.title}</p>
                    </div>
                    <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                      Connect
                    </button>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium">
                View all employees
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Individual profile layout (existing code)
  const experience = [
    {
      id: '1',
      title: profile.title.split(' at ')[0],
      company: profile.company,
      location: profile.location,
      startDate: 'Jan 2021',
      endDate: 'Present',
      duration: '3 yrs',
      description: `Leading product strategy and execution for ${profile.company}'s core features. Collaborating with engineering, design, and data science teams to deliver exceptional user experiences.`
    },
    {
      id: '2',
      title: 'Product Manager',
      company: 'TechStartup Inc.',
      location: 'San Francisco, California, United States',
      startDate: 'Jun 2018',
      endDate: 'Dec 2020',
      duration: '2 yrs 7 mos',
      description: 'Built and launched mobile app features for fintech startup. Managed product roadmap and worked closely with cross-functional teams to achieve business objectives.'
    }
  ];

  const education = [
    {
      id: '1',
      degree: 'Master of Business Administration - MBA',
      school: 'Stanford Graduate School of Business',
      startDate: '2016',
      endDate: '2018',
      description: 'Concentration in Technology and Innovation Management'
    },
    {
      id: '2',
      degree: 'Bachelor of Science - BS, Computer Science',
      school: 'University of California, Berkeley',
      startDate: '2012',
      endDate: '2016',
      description: 'Magna Cum Laude, Phi Beta Kappa'
    }
  ];

  const skills = [
    'Product Management', 'Product Strategy', 'User Research', 'Data Analysis',
    'A/B Testing', 'Agile Methodology', 'Cross-functional Leadership', 'SQL',
    'Python', 'Figma', 'Jira', 'Analytics'
  ];

  const recentActivity = [
    {
      id: '1',
      type: 'achievement',
      icon: Award,
      title: 'Completed Advanced Product Management Certification',
      description: 'Product School - Advanced PM Certificate',
      timestamp: '2 days ago',
      color: 'text-purple-600 bg-purple-100'
    },
    {
      id: '2',
      type: 'work',
      icon: Briefcase,
      title: 'Led successful product launch',
      description: 'Launched new feature that increased user engagement by 25%',
      timestamp: '1 week ago',
      color: 'text-green-600 bg-green-100'
    },
    {
      id: '3',
      type: 'network',
      icon: Users,
      title: 'Connected with 8 new professionals',
      description: 'Expanded network in product management community',
      timestamp: '2 weeks ago',
      color: 'text-blue-600 bg-blue-100'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Network
      </button>

      {/* Profile Header */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Cover Image */}
        <div className="h-48 bg-gradient-to-r from-primary-500 to-blue-600 relative">
          <img
            src={profile.coverImage}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute -bottom-16 left-8">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
            />
          </div>
        </div>

        <div className="pt-20 pb-8 px-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
              <p className="text-xl text-gray-700 mt-2">{profile.title}</p>
              <div className="flex items-center space-x-4 mt-3 text-gray-600">
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {profile.location}
                </span>
                <span className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {profile.connections}+ connections
                </span>
                {profile.mutualConnections && (
                  <span className="text-blue-600 font-medium">
                    {profile.mutualConnections} mutual connections
                  </span>
                )}
              </div>

              {/* Contact Information */}
              <div className="flex items-center space-x-6 mt-4 text-sm">
                {profile.email && (
                  <a href={`mailto:${profile.email}`} className="flex items-center text-gray-600 hover:text-primary-600 transition-colors">
                    <Mail className="w-4 h-4 mr-1" />
                    {profile.email}
                  </a>
                )}
                {profile.phone && (
                  <a href={`tel:${profile.phone}`} className="flex items-center text-gray-600 hover:text-primary-600 transition-colors">
                    <Phone className="w-4 h-4 mr-1" />
                    {profile.phone}
                  </a>
                )}
                {profile.website && (
                  <a 
                    href={`https://${profile.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
                  >
                    <Globe className="w-4 h-4 mr-1" />
                    {profile.website}
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex space-x-3">
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center">
                <UserPlus className="w-5 h-5 mr-2" />
                Connect
              </button>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Message
              </button>
              <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                More
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">{profile.summary}</p>
          </div>

          {/* Experience */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Experience</h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-primary-600 font-medium">{exp.company}</p>
                    <p className="text-gray-600 text-sm">{exp.startDate} - {exp.endDate} · {exp.duration}</p>
                    <p className="text-gray-600 text-sm">{exp.location}</p>
                    <p className="text-gray-700 mt-2 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Education</h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-primary-600 font-medium">{edu.school}</p>
                    <p className="text-gray-600 text-sm">{edu.startDate} - {edu.endDate}</p>
                    <p className="text-gray-700 mt-2">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center justify-center">
                <UserPlus className="w-5 h-5 mr-2" />
                Send Connection Request
              </button>
              <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Send Message
              </button>
              <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center">
                <Star className="w-5 h-5 mr-2" />
                Save Profile
              </button>
            </div>
          </div>

          {/* Company Info */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{profile.company}</h4>
                <p className="text-sm text-gray-600">Technology Company</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Industry:</span>
                <span className="text-gray-900">Technology</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Company size:</span>
                <span className="text-gray-900">10,000+ employees</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Founded:</span>
                <span className="text-gray-900">2004</span>
              </div>
            </div>
          </div>

          {/* Mutual Connections */}
          {profile.mutualConnections > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Mutual Connections ({profile.mutualConnections})
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Alex Chen', title: 'Software Engineer at Google', avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
                  { name: 'Maria Rodriguez', title: 'UX Designer at Adobe', avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' },
                  { name: 'David Kim', title: 'Product Manager at Stripe', avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop' }
                ].slice(0, 3).map((connection, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <img
                      src={connection.avatar}
                      alt={connection.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{connection.name}</p>
                      <p className="text-xs text-gray-500 truncate">{connection.title}</p>
                    </div>
                  </div>
                ))}
                {profile.mutualConnections > 3 && (
                  <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                    View all {profile.mutualConnections} mutual connections
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Recent Activity */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activity.color}`}>
                    <activity.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {activity.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileViewPage;