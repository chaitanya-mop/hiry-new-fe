import React, { useState } from 'react';
import PageHero from './PageHero';
import { UserPlus, X, Search, Users } from 'lucide-react';

interface NetworkPageProps {
  onViewProfile: (profileId: string) => void;
}

const NetworkPage: React.FC<NetworkPageProps> = ({ onViewProfile }) => {
  const [activeTab, setActiveTab] = useState<'grow' | 'requests'>('grow');

  const suggestions = [
    {
      id: '1',
      name: 'Jennifer Liu',
      title: 'Product Manager at Meta',
      avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      mutualConnections: 12,
      company: 'Meta'
    },
    {
      id: '2',
      name: 'Michael Torres',
      title: 'Senior Developer at Netflix',
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      mutualConnections: 8,
      company: 'Netflix'
    },
    {
      id: '3',
      name: 'Emily Watson',
      title: 'Design Lead at Figma',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      mutualConnections: 15,
      company: 'Figma'
    },
    {
      id: '4',
      name: 'Daniel Rodriguez',
      title: 'Engineering Manager at Stripe',
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      mutualConnections: 6,
      company: 'Stripe'
    },
    {
      id: '5',
      name: 'Lisa Chen',
      title: 'VP of Design at Airbnb',
      avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      mutualConnections: 23,
      company: 'Airbnb'
    },
    {
      id: '6',
      name: 'James Wilson',
      title: 'Product Designer at Google',
      avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      mutualConnections: 9,
      company: 'Google'
    }
  ];

  const connectionRequests = [
    {
      id: '1',
      name: 'Sarah Kim',
      title: 'UX Researcher at Apple',
      avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      message: 'Hi Sarah! I came across your profile and was impressed by your work in product design. Would love to connect!'
    },
    {
      id: '2',
      name: 'Robert Johnson',
      title: 'Senior Engineer at Microsoft',
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      message: 'Hello! I noticed we both work in tech and would like to expand my professional network. Thanks!'
    }
  ];

  const companyProfiles = [
    {
      id: 'company-1',
      name: 'Meta',
      industry: 'Technology',
      logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      size: '10,000+ employees',
      followers: 2500000,
      openJobs: 1250
    },
    {
      id: 'company-2',
      name: 'Netflix',
      industry: 'Entertainment',
      logo: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      size: '5,000-10,000 employees',
      followers: 1800000,
      openJobs: 320
    },
    {
      id: 'company-3',
      name: 'Figma',
      industry: 'Design Software',
      logo: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      size: '1,000-5,000 employees',
      followers: 950000,
      openJobs: 85
    },
    {
      id: 'company-4',
      name: 'Stripe',
      industry: 'Financial Technology',
      logo: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      size: '1,000-5,000 employees',
      followers: 750000,
      openJobs: 180
    }
  ];

  return (
    <div>
      <PageHero
        title="Network"
        subtitle="Manage and grow connections"
        kpis={[
          { label: 'Connections', value: '500+', color: 'blue' },
          { label: 'Requests', value: connectionRequests.length, color: 'orange' },
          { label: 'Companies', value: companyProfiles.length, color: 'green' },
          { label: 'Growth', value: '+12', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="import" className="btn-secondary">Import</button>,
          <button key="invite" className="btn-primary">Invite</button>
        ]}
      />

      <div className="page-container section-spacing">
        {/* Search Bar */}
        <div className="card-elevated p-4 mb-6">
          <div className="search-container max-w-md">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search connections"
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm"
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="card-elevated">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('grow')}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'grow'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-primary-600'
                }`}
              >
                Grow your network
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'requests'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-primary-600'
                }`}
              >
                Connection requests ({connectionRequests.length})
              </button>
            </nav>
          </div>

          <div className="p-8">
            {activeTab === 'grow' && (
              <div className="space-y-8">
                <div>
                  <h2 className="heading-sm mb-2">People you may know</h2>
                  <p className="text-body">Connect with colleagues and industry professionals</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {suggestions.map((person) => (
                    <div key={person.id} className="card p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <img
                          src={person.avatar}
                          alt={person.name}
                          className="w-16 h-16 rounded-xl"
                        />
                        <button className="text-gray-400 hover:text-gray-600">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mb-4">
                        <h3 className="font-semibold text-gray-900 hover:text-primary-600 cursor-pointer">
                          <button onClick={() => onViewProfile(person.id)} className="text-left">
                            {person.name}
                          </button>
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">{person.title}</p>
                        <p className="text-xs text-gray-500 mt-2 flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {person.mutualConnections} mutual connections
                        </p>
                      </div>

                      <button className="w-full btn-secondary flex items-center justify-center">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Connect
                      </button>
                    </div>
                  ))}
                </div>

                {/* Company Profiles */}
                <div>
                  <h3 className="heading-sm mb-6">Companies to Follow</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {companyProfiles.map((company) => (
                      <div key={company.id} className="card p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-start space-x-4">
                          <img
                            src={company.logo}
                            alt={company.name}
                            className="w-16 h-16 rounded-xl"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 hover:text-primary-600 cursor-pointer">
                              <button onClick={() => onViewProfile(company.id)} className="text-left">
                                {company.name}
                              </button>
                            </h4>
                            <p className="text-sm text-gray-600">{company.industry}</p>
                            <p className="text-xs text-gray-500 mt-1">{company.size}</p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                              <span>{(company.followers / 1000).toLocaleString()}K followers</span>
                              <span>{company.openJobs} jobs</span>
                            </div>
                          </div>
                        </div>
                        <button className="w-full mt-4 btn-secondary">
                          Follow
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div>
                {connectionRequests.length > 0 ? (
                  <div className="space-y-6">
                    <div>
                      <h2 className="heading-sm mb-2">Connection requests</h2>
                      <p className="text-body">People who want to connect with you</p>
                    </div>

                    <div className="space-y-6">
                      {connectionRequests.map((request) => (
                        <div key={request.id} className="card p-6">
                          <div className="flex items-start space-x-4">
                            <img
                              src={request.avatar}
                              alt={request.name}
                              className="w-16 h-16 rounded-xl flex-shrink-0"
                            />
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-semibold text-gray-900 hover:text-primary-600 cursor-pointer">
                                    <button onClick={() => onViewProfile(request.id)} className="text-left">
                                      {request.name}
                                    </button>
                                  </h3>
                                  <p className="text-sm text-gray-600">{request.title}</p>
                                </div>
                              </div>
                              
                              {request.message && (
                                <div className="mt-3 p-3 bg-gray-50 rounded-xl">
                                  <p className="text-sm text-gray-700">{request.message}</p>
                                </div>
                              )}

                              <div className="flex space-x-3 mt-4">
                                <button className="btn-primary">
                                  Accept
                                </button>
                                <button className="btn-secondary">
                                  Decline
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-state-icon">
                      <Users className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="empty-state-title">No connection requests</h3>
                    <p className="empty-state-description">When people send you connection requests, they'll appear here.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkPage;