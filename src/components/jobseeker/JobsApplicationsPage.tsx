import React, { useState } from 'react';
import PageHero from '../common/PageHero';
import { Search, MapPin, Briefcase, Clock, Bookmark, Filter, Award, DollarSign, Building, Calendar, CheckCircle, AlertCircle, XCircle, Eye, MessageSquare, FileText, Bot, Sparkles, Heart, MoreHorizontal, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import CustomSelect from '../common/CustomSelect';

interface JobsApplicationsPageProps {
  onJobSelect?: (jobId: string) => void;
}

const JobsApplicationsPage: React.FC<JobsApplicationsPageProps> = ({ onJobSelect }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'jobs' | 'applications'>('jobs');
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'applied' | 'interview' | 'offer' | 'rejected'>('all');

  const sortOptions = [
    { value: 'relevance', label: 'Sort by: Relevance' },
    { value: 'date', label: 'Sort by: Date' },
    { value: 'salary', label: 'Sort by: Salary' },
    { value: 'match', label: 'Sort by: Match %' }
  ];

  // Only job seekers can access this page
  if (user?.userType !== 'job-seeker') {
    return (
      <div className="page-container section-spacing">
        <div className="container-narrow">
          <div className="card-elevated p-8 text-center">
            <h2 className="heading-md mb-4">Employer Job Management</h2>
            <p className="text-body mb-6">Manage your company's job postings and track applications.</p>
            <button className="btn-primary">
              Create New Job Posting
            </button>
          </div>
        </div>
      </div>
    );
  }

  const recommendedJobs = [
    {
      id: '1',
      title: 'Software Engineer',
      company: 'Google',
      logo: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
      location: 'Mountain View, CA',
      type: 'Full-time',
      level: 'Senior Level',
      salary: '$120k/yr - $180k/yr',
      matchPercentage: 97,
      applicants: 'Less than 25 applicants',
      postedTime: '1 hour ago',
      tags: ['H1B sponsorship', 'Growth', 'Public Company'],
      description: 'Join our team to build next-generation software solutions that impact billions of users worldwide.',
      matchReasons: {
        experience: 100,
        skills: 93,
        industry: 91
      },
      benefits: ['H1B Sponsorship', 'Actively Hiring', 'Career Opportunities'],
      companyType: 'Information Technology • Advertising • Public Company'
    },
    {
      id: '2',
      title: 'Cloud Software Engineer',
      company: 'Intel',
      logo: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
      location: 'Santa Clara, CA',
      type: 'Full-time',
      level: 'Mid Level',
      salary: '$110k/yr - $160k/yr',
      matchPercentage: 94,
      applicants: 'Less than 25 applicants',
      postedTime: '2 hours ago',
      tags: ['AI/ML', 'Cloud Computing', 'Public Company'],
      description: 'Work on cutting-edge cloud infrastructure and AI technologies that power the future of computing.',
      matchReasons: {
        experience: 95,
        skills: 89,
        industry: 98
      },
      benefits: ['H1B Sponsorship', 'Actively Hiring', 'Innovation Focus'],
      companyType: 'Artificial Intelligence (AI) • Information Technology • Public Company'
    },
    {
      id: '3',
      title: 'Senior Product Designer',
      company: 'Meta',
      logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
      location: 'Menlo Park, CA',
      type: 'Full-time',
      level: 'Senior Level',
      salary: '$130k/yr - $190k/yr',
      matchPercentage: 95,
      applicants: 'Less than 50 applicants',
      postedTime: '3 hours ago',
      tags: ['Design Systems', 'User Research', 'Remote OK'],
      description: 'Shape the future of social connection through innovative design solutions.',
      matchReasons: {
        experience: 98,
        skills: 94,
        industry: 93
      },
      benefits: ['Remote Work', 'Design Impact', 'Global Scale'],
      companyType: 'Social Media • Technology • Public Company'
    }
  ];

  const applications = [
    {
      id: '1',
      company: 'Google',
      position: 'Senior Software Engineer',
      location: 'Mountain View, CA',
      appliedDate: '2024-01-15',
      status: 'interview',
      statusText: 'Interview Scheduled',
      salary: '$150k - $200k',
      nextStep: 'Technical Interview on Jan 25',
      notes: 'Completed phone screening. Technical round with the team lead.',
      applicationMethod: 'Company Website',
      jobType: 'Full-time'
    },
    {
      id: '2',
      company: 'Microsoft',
      position: 'Product Manager',
      location: 'Seattle, WA',
      appliedDate: '2024-01-12',
      status: 'applied',
      statusText: 'Application Under Review',
      salary: '$140k - $180k',
      nextStep: 'Waiting for response',
      notes: 'Applied through LinkedIn. Strong match for requirements.',
      applicationMethod: 'LinkedIn',
      jobType: 'Full-time'
    },
    {
      id: '3',
      company: 'Apple',
      position: 'UX Designer',
      location: 'Cupertino, CA',
      appliedDate: '2024-01-10',
      status: 'offer',
      statusText: 'Offer Received',
      salary: '$130k - $170k',
      nextStep: 'Respond by Jan 30',
      notes: 'Great team culture. Offer includes stock options.',
      applicationMethod: 'Referral',
      jobType: 'Full-time'
    }
  ];

  const popularSkills = [
    'React', 'JavaScript', 'Python', 'AWS', 'Node.js', 'TypeScript', 
    'Docker', 'Kubernetes', 'Machine Learning', 'SQL', 'Git', 'Agile'
  ];

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied':
        return <Clock className="w-4 h-4" />;
      case 'interview':
        return <AlertCircle className="w-4 h-4" />;
      case 'offer':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied':
        return 'badge-info';
      case 'interview':
        return 'badge-warning';
      case 'offer':
        return 'badge-success';
      case 'rejected':
        return 'badge-error';
      default:
        return 'badge-neutral';
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesSearch = app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.position.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const statusCounts = {
    all: applications.length,
    applied: applications.filter(app => app.status === 'applied').length,
    interview: applications.filter(app => app.status === 'interview').length,
    offer: applications.filter(app => app.status === 'offer').length,
    rejected: applications.filter(app => app.status === 'rejected').length
  };

  return (
    <div>
      <PageHero
        title="Jobs & Applications"
        subtitle="Discover opportunities and track applications"
        kpis={[
          { label: 'Applications', value: applications.length, color: 'blue' },
          { label: 'Interviews', value: applications.filter(app => app.status === 'interview').length, color: 'orange' },
          { label: 'Offers', value: applications.filter(app => app.status === 'offer').length, color: 'green' },
          { label: 'Response', value: '32%', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="jobs" onClick={() => setActiveTab('jobs')} className="btn-secondary">Browse</button>,
          <button key="applications" onClick={() => setActiveTab('applications')} className="btn-primary">Track</button>
        ]}
      />

      <div className="page-container section-spacing">
        {/* Search and Filters */}
        <div className="card-elevated p-6">
          {activeTab === 'jobs' && (
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="search-container">
                  <Search className="search-icon" />
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm"
                  />
                </div>
                <div className="search-container">
                  <MapPin className="search-icon" />
                  <input
                    type="text"
                    placeholder="City, state, or remote"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm"
                  />
                </div>
                <button className="btn-primary">
                  Search
                </button>
                <button className="btn-secondary">
                  <Filter className="w-5 h-5" />
                </button>
              </div>

              {/* Skills Filter */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Filter by Skills:</h3>
                <div className="flex flex-wrap gap-2">
                  {popularSkills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => handleSkillToggle(skill)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        selectedSkills.includes(skill)
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-4">
              <div className="search-container">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search applications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              {/* Status Filter Tabs */}
              <div className="filter-tabs">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'applied', label: 'Applied' },
                  { key: 'interview', label: 'Interview' },
                  { key: 'offer', label: 'Offers' },
                  { key: 'rejected', label: 'Rejected' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setStatusFilter(tab.key as any)}
                    className={`filter-tab ${
                      statusFilter === tab.key ? 'filter-tab-active' : 'filter-tab-inactive'
                    }`}
                  >
                    {tab.label} ({statusCounts[tab.key as keyof typeof statusCounts]})
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="card-elevated">
          {activeTab === 'jobs' ? (
            <div>
              {/* Jobs Header */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-emerald-50 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="heading-md mb-2">Perfect Matches for You</h2>
                    <p className="text-body">
                      {recommendedJobs.length} high-quality jobs matched to your profile
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-emerald-600">97%</div>
                    <div className="text-sm text-gray-600">Avg Match</div>
                  </div>
                </div>
              </div>

              {/* Job Listings */}
              <div className="p-6 space-y-6">
                {recommendedJobs.map((job) => (
                  <div key={job.id} className="card p-6 hover:shadow-lg transition-shadow">
                    {/* Job Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-start space-x-4 flex-1">
                        <img
                          src={job.logo}
                          alt={job.company}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          {/* Time and Early Applicant Badge */}
                          <div className="flex items-center space-x-3 mb-3 text-sm">
                            <span>{job.postedTime}</span>
                            <span className="badge badge-info">
                              🚀 Be an early applicant
                            </span>
                            <span className="text-gray-500">2 colleagues work here</span>
                          </div>
                          
                          {/* Job Title */}
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                          
                          {/* Company Info */}
                          <div className="flex items-center space-x-2 text-gray-700 mb-4">
                            <span className="font-medium">{job.company}</span>
                            <span>•</span>
                            <span className="text-sm text-gray-600">{job.companyType}</span>
                          </div>
                          
                          {/* Job Details Grid */}
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center text-gray-600">
                              <MapPin className="w-4 h-4 mr-2" />
                              <span className="font-medium">{job.location}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <Clock className="w-4 h-4 mr-2" />
                              <span className="font-medium">{job.type}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <Briefcase className="w-4 h-4 mr-2" />
                              <span className="font-medium">{job.level}</span>
                            </div>
                            <div className="flex items-center text-emerald-600">
                              <DollarSign className="w-4 h-4 mr-2" />
                              <span className="font-bold">{job.salary}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Match Score */}
                      <div className="bg-emerald-600 text-white rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold">{job.matchPercentage}%</div>
                        <div className="text-xs font-medium">MATCH</div>
                      </div>
                    </div>

                    {/* Benefits Tags */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      {job.tags.map((tag, index) => (
                        <span key={index} className="skill-tag skill-tag-primary">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Applicant Count */}
                    <div className="flex items-center space-x-2 mb-6">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600 font-medium">{job.applicants}</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <button className="btn-ghost">
                          <Bookmark className="w-5 h-5" />
                        </button>
                        <button className="btn-ghost">
                          <Heart className="w-5 h-5" />
                        </button>
                        <button className="btn-secondary flex items-center">
                          <Sparkles className="w-4 h-4 mr-2" />
                          ASK HIRY AI
                        </button>
                      </div>
                      <button className="btn-primary text-lg px-8 py-3">
                        🚀 APPLY NOW
                      </button>
                    </div>

                    {/* Why This Job Matches */}
                    <div className="p-6 bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200 rounded-xl">
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-gray-900 text-lg">Why We Recommend This Job</span>
                      </div>
                      <p className="text-gray-700 mb-6 leading-relaxed">{job.description}</p>
                      
                      {/* Match Breakdown */}
                      <div className="grid grid-cols-3 gap-6">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-16 border-4 border-emerald-500 rounded-xl flex items-center justify-center font-bold text-emerald-600 bg-white">
                            {job.matchReasons.experience}%
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">Experience</div>
                            <div className="text-sm text-gray-600">Perfect Level Match</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-16 border-4 border-blue-500 rounded-xl flex items-center justify-center font-bold text-blue-600 bg-white">
                            {job.matchReasons.skills}%
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">Skills</div>
                            <div className="text-sm text-gray-600">Strong Alignment</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-16 border-4 border-purple-500 rounded-xl flex items-center justify-center font-bold text-purple-600 bg-white">
                            {job.matchReasons.industry}%
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">Industry</div>
                            <div className="text-sm text-gray-600">Great Fit</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {filteredApplications.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {filteredApplications.map((application) => (
                    <div key={application.id} className="p-6 hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                {application.position}
                              </h3>
                              <p className="text-gray-600 mb-2">{application.company}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <div className="flex items-center">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {application.location}
                                </div>
                                <div className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  Applied {new Date(application.appliedDate).toLocaleDateString()}
                                </div>
                                <div className="flex items-center">
                                  <DollarSign className="w-4 h-4 mr-1" />
                                  {application.salary}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className={`badge ${getStatusColor(application.status)} flex items-center`}>
                                {getStatusIcon(application.status)}
                                <span className="ml-1">{application.statusText}</span>
                              </span>
                              <button className="btn-ghost">
                                <MoreHorizontal className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-2">
                              <strong>Next Step:</strong> {application.nextStep}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Notes:</strong> {application.notes}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>Applied via {application.applicationMethod}</span>
                              <span>•</span>
                              <span>{application.jobType}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button className="btn-ghost">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="btn-ghost">
                                <MessageSquare className="w-4 h-4" />
                              </button>
                              <button className="btn-ghost">
                                <FileText className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
                  <p className="text-gray-600 mb-6">
                    {statusFilter === 'all' 
                      ? "You haven't applied to any jobs yet."
                      : `No applications with status "${statusFilter}".`
                    }
                  </p>
                  <button className="btn-primary">
                    Browse Jobs
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobsApplicationsPage;