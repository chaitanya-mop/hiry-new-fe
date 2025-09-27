import React, { useState } from 'react';
import { Search, MapPin, Briefcase, Clock, Bookmark, Filter, Award, DollarSign, Building } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface JobsPageProps {
  onJobSelect?: (jobId: string) => void;
}

const JobsPage: React.FC<JobsPageProps> = ({ onJobSelect }) => {
  const { user } = useAuth();
  
  // Only job seekers can browse and apply to jobs
  if (user?.userType !== 'job-seeker') {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Employer Job Management</h2>
        <p className="text-gray-600 mb-6">Manage your company's job postings and track applications.</p>
        <button className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
          Create New Job Posting
        </button>
      </div>
    );
  }

  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const jobs = [
    {
      id: '1',
      title: 'Senior Product Designer',
      company: 'Stripe',
      location: 'San Francisco, CA',
      type: 'Full-time',
      posted: '2 days ago',
      description: 'Join our design team to create beautiful, functional experiences for millions of businesses worldwide.',
      salary: '$150k - $200k',
      isBookmarked: false,
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      matchPercentage: 95,
      remote: false
    },
    {
      id: '2',
      title: 'UX Research Manager',
      company: 'Adobe',
      location: 'Remote',
      type: 'Full-time',
      posted: '1 week ago',
      description: 'Lead a team of researchers to uncover insights that drive product decisions across Creative Cloud.',
      salary: '$140k - $180k',
      isBookmarked: true,
      skills: ['User Research', 'Data Analysis', 'Leadership', 'Usability Testing'],
      matchPercentage: 88,
      remote: true
    },
    {
      id: '3',
      title: 'Product Design Lead',
      company: 'Figma',
      location: 'San Francisco, CA',
      type: 'Full-time',
      posted: '3 days ago',
      description: 'Shape the future of design tools by leading design for our core collaboration features.',
      salary: '$160k - $220k',
      isBookmarked: false,
      skills: ['Product Design', 'Leadership', 'Figma', 'Design Strategy'],
      matchPercentage: 92,
      remote: false
    },
    {
      id: '4',
      title: 'Senior UX Designer',
      company: 'Airbnb',
      location: 'San Francisco, CA',
      type: 'Full-time',
      posted: '5 days ago',
      description: 'Design experiences that help people belong anywhere, working on host and guest experiences.',
      salary: '$130k - $170k',
      isBookmarked: false,
      skills: ['UX Design', 'User Research', 'Prototyping', 'Mobile Design'],
      matchPercentage: 85,
      remote: false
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

  return (
    <div className="max-w-6xl mx-auto">
      {/* Search Header */}
      <div className="bg-white border border-gray-200 p-6 mb-6">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Find Your Perfect Job</h1>
          <p className="text-gray-600">Discover opportunities that match your skills and experience</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Job title, keywords, or company"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="City, state, or remote"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium">
            Search
          </button>
          <button className="p-3 border border-gray-300 hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Skills Filter */}
        <div className="mt-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Filter by Skills:</h3>
          <div className="flex flex-wrap gap-2">
            {popularSkills.map((skill) => (
              <button
                key={skill}
                onClick={() => handleSkillToggle(skill)}
                className={`px-3 py-1 text-sm font-medium transition-colors ${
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

      <div className="flex gap-6">
        {/* Filters Sidebar */}
        <div className="w-72">
          <div className="bg-white border border-gray-200 p-4">
            <h3 className="font-medium text-gray-900 mb-4">Filters</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Salary Range</h4>
                <div className="space-y-2">
                  {['$50k - $80k', '$80k - $120k', '$120k - $160k', '$160k+'].map((range) => (
                    <label key={range} className="flex items-center">
                      <input type="checkbox" className="border-gray-300 text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-700">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-2">Job Type</h4>
                <div className="space-y-2">
                  {['Full-time', 'Part-time', 'Contract', 'Internship'].map((type) => (
                    <label key={type} className="flex items-center">
                      <input type="checkbox" className="border-gray-300 text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-2">Experience Level</h4>
                <div className="space-y-2">
                  {['Entry level', 'Associate', 'Mid-Senior level', 'Director'].map((level) => (
                    <label key={level} className="flex items-center">
                      <input type="checkbox" className="border-gray-300 text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-700">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-2">Remote</h4>
                <div className="space-y-2">
                  {['On-site', 'Remote', 'Hybrid'].map((mode) => (
                    <label key={mode} className="flex items-center">
                      <input type="checkbox" className="border-gray-300 text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-700">{mode}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Job Results */}
        <div className="flex-1">
          <div className="bg-white border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="font-medium text-gray-900">
                  {jobs.length} jobs found
                </h2>
                <select className="px-3 py-2 border border-gray-300 text-sm">
                  <option>Sort by: Relevance</option>
                  <option>Sort by: Date</option>
                  <option>Sort by: Salary</option>
                  <option>Sort by: Match %</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {jobs.map((job) => (
                <div key={job.id} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 text-xs font-medium ${
                              job.matchPercentage >= 90 ? 'bg-green-50 text-green-600' :
                              job.matchPercentage >= 80 ? 'bg-blue-50 text-blue-600' :
                              'bg-gray-50 text-gray-600'
                            }`}>
                              {job.matchPercentage}% match
                            </span>
                            {job.remote && (
                              <span className="px-2 py-1 bg-purple-50 text-purple-600 text-xs font-medium">
                                Remote
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                            {job.title}
                          </h3>
                          <p className="text-primary-600 font-medium">{job.company}</p>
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
                              <Clock className="w-4 h-4 mr-1" />
                              {job.posted}
                            </span>
                            <span className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              {job.salary}
                            </span>
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-blue-600 transition-colors">
                          <Bookmark className={`w-5 h-5 ${job.isBookmarked ? 'fill-current text-blue-600' : ''}`} />
                        </button>
                      </div>

                      <p className="text-gray-700 mt-3 leading-relaxed">
                        {job.description}
                      </p>

                      {/* Skills */}
                      <div className="mt-3">
                        <div className="flex items-center space-x-2">
                          <Award className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Required skills:</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {job.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-100 text-gray-700 text-sm"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex space-x-3">
                          <button 
                            onClick={() => console.log('Save job:', job.id)}
                            className="px-4 py-2 border border-primary-600 text-primary-600 hover:bg-primary-50 transition-colors font-medium"
                          >
                            Save
                          </button>
                          <button 
                            onClick={() => console.log('Quick apply to:', job.id)}
                            className="px-4 py-2 bg-primary-600 text-white hover:bg-primary-700 transition-colors font-medium"
                          >
                            Quick Apply
                          </button>
                          <button 
                            onClick={() => onJobSelect?.(job.id)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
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

export default JobsPage;