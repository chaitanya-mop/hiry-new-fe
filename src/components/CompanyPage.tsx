import React, { useState } from 'react';
import { ArrowLeft, MapPin, Users, Star, Plus, ExternalLink, Briefcase, TrendingUp, Calendar, Globe, Building } from 'lucide-react';

interface CompanyPageProps {
  companyId: string;
  onBack: () => void;
}

const CompanyPage: React.FC<CompanyPageProps> = ({ companyId, onBack }) => {
  const [activeTab, setActiveTab] = useState<'about' | 'jobs' | 'people' | 'updates'>('about');
  const [isFollowing, setIsFollowing] = useState(false);

  // Mock company data - in a real app, this would be fetched based on companyId
  const company = {
    id: companyId,
    name: 'Google',
    logo: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    coverImage: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200&h=300&fit=crop',
    industry: 'Technology',
    size: '100,000+ employees',
    location: 'Mountain View, CA',
    followers: 15420000,
    description: 'Our mission is to organize the world\'s information and make it universally accessible and useful. Since our founding in 1998, Google has grown by leaps and bounds.',
    website: 'https://www.google.com',
    founded: '1998',
    specialties: ['Search', 'Advertising', 'Cloud Computing', 'Software', 'Hardware'],
    employees: 156000,
    openJobs: 2847,
    rating: 4.4,
    headquarters: 'Mountain View, California, United States'
  };

  const jobs = [
    {
      id: '1',
      title: 'Senior Software Engineer',
      location: 'Mountain View, CA',
      type: 'Full-time',
      posted: '2 days ago',
      applicants: 127
    },
    {
      id: '2',
      title: 'Product Manager',
      location: 'San Francisco, CA',
      type: 'Full-time',
      posted: '1 week ago',
      applicants: 89
    },
    {
      id: '3',
      title: 'UX Designer',
      location: 'New York, NY',
      type: 'Full-time',
      posted: '3 days ago',
      applicants: 156
    }
  ];

  const employees = [
    {
      id: '1',
      name: 'Sundar Pichai',
      title: 'CEO',
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      connections: 500
    },
    {
      id: '2',
      name: 'Ruth Porat',
      title: 'CFO',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      connections: 500
    },
    {
      id: '3',
      name: 'Thomas Kurian',
      title: 'CEO, Google Cloud',
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      connections: 500
    }
  ];

  const updates = [
    {
      id: '1',
      content: 'Excited to announce our new AI breakthrough that will revolutionize how we search and discover information.',
      timestamp: '2 days ago',
      likes: 1240,
      comments: 89
    },
    {
      id: '2',
      content: 'Join us at Google I/O 2024! Register now for the latest updates on Android, Chrome, AI, and more.',
      timestamp: '1 week ago',
      likes: 2156,
      comments: 234
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-primary-600 transition-colors mb-4"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Companies
      </button>

      {/* Company Header */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        {/* Cover Image */}
        <div className="h-48 bg-gradient-to-r from-primary-500 to-primary-600 relative">
          <img
            src={company.coverImage}
            alt="Company cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute -bottom-12 left-6">
            <img
              src={company.logo}
              alt={company.name}
              className="w-24 h-24 rounded border-4 border-white bg-white"
            />
          </div>
        </div>

        <div className="pt-16 pb-6 px-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{company.name}</h1>
              <p className="text-lg text-gray-700 mb-2">{company.industry}</p>
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{company.location} • </span>
                <Users className="w-4 h-4 ml-2 mr-1" />
                <span>{company.employees.toLocaleString()} employees • </span>
                <span>{(company.followers / 1000000).toFixed(1)}M followers</span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
                  <span>{company.rating} rating</span>
                </div>
                <div className="flex items-center">
                  <Briefcase className="w-4 h-4 mr-1" />
                  <span>{company.openJobs} open jobs</span>
                </div>
                <div className="flex items-center">
                  <Globe className="w-4 h-4 mr-1" />
                  <a href={company.website} className="text-blue-600 hover:underline">
                    Visit website
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsFollowing(!isFollowing)}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  isFollowing
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                Visit website
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-t border-gray-200">
          <nav className="flex">
            {[
              { id: 'about', label: 'About' },
              { id: 'jobs', label: `Jobs (${company.openJobs})` },
              { id: 'people', label: 'People' },
              { id: 'updates', label: 'Updates' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-primary-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {activeTab === 'about' && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About {company.name}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{company.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Company Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Industry:</span>
                      <span className="text-gray-900">{company.industry}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Company size:</span>
                      <span className="text-gray-900">{company.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Founded:</span>
                      <span className="text-gray-900">{company.founded}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Headquarters:</span>
                      <span className="text-gray-900">{company.headquarters}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {company.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'jobs' && (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Open positions at {company.name}</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {jobs.map((job) => (
                  <div key={job.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                          {job.title}
                        </h3>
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
                        <p className="text-sm text-gray-600 mt-2">
                          {job.applicants} applicants
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                        Quick Apply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-gray-200">
                <button className="text-primary-600 hover:text-primary-700 font-medium">
                  View all {company.openJobs} jobs
                </button>
              </div>
            </div>
          )}

          {activeTab === 'people' && (
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">People at {company.name}</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {employees.map((employee) => (
                  <div key={employee.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img
                          src={employee.avatar}
                          alt={employee.name}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 hover:text-primary-600 cursor-pointer">
                            {employee.name}
                          </h3>
                          <p className="text-sm text-gray-600">{employee.title}</p>
                          <p className="text-xs text-gray-500">{employee.connections}+ connections</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                        Connect
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 border-t border-gray-200">
                <button className="text-primary-600 hover:text-primary-700 font-medium">
                  View all employees
                </button>
              </div>
            </div>
          )}

          {activeTab === 'updates' && (
            <div className="space-y-4">
              {updates.map((update) => (
                <div key={update.id} className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-start space-x-3">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="w-10 h-10 rounded"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-medium text-gray-900">{company.name}</h4>
                        <span className="text-sm text-gray-500">• {update.timestamp}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-4">{update.content}</p>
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
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4">
          {/* Company Stats */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-medium text-gray-900 mb-4">Company Statistics</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Employees</span>
                <span className="font-medium text-gray-900">{company.employees.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Followers</span>
                <span className="font-medium text-gray-900">{(company.followers / 1000000).toFixed(1)}M</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Open Jobs</span>
                <span className="font-medium text-gray-900">{company.openJobs}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Rating</span>
                <div className="flex items-center">
                  <Star className="w-4 h-4 fill-current text-yellow-400 mr-1" />
                  <span className="font-medium text-gray-900">{company.rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Similar Companies */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-medium text-gray-900 mb-4">Similar Companies</h3>
            <div className="space-y-3">
              {['Microsoft', 'Apple', 'Meta'].map((companyName, index) => (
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
        </div>
      </div>
    </div>
  );
};

export default CompanyPage;