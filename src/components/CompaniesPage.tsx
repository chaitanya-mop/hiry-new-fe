import React, { useState } from 'react';
import { Search, Filter, MapPin, Users, Star, Plus, Building, TrendingUp } from 'lucide-react';

interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  location: string;
  followers: number;
  description: string;
  isFollowing: boolean;
  employees: number;
  openJobs: number;
  rating: number;
}

interface CompaniesPageProps {
  onSelectCompany: (companyId: string) => void;
}

const CompaniesPage: React.FC<CompaniesPageProps> = ({ onSelectCompany }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'following' | 'recommended'>('all');

  const companies: Company[] = [
    {
      id: '1',
      name: 'Google',
      logo: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      industry: 'Technology',
      size: '100,000+ employees',
      location: 'Mountain View, CA',
      followers: 15420000,
      description: 'Our mission is to organize the world\'s information and make it universally accessible and useful.',
      isFollowing: true,
      employees: 156000,
      openJobs: 2847,
      rating: 4.4
    },
    {
      id: '2',
      name: 'Microsoft',
      logo: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      industry: 'Technology',
      size: '100,000+ employees',
      location: 'Redmond, WA',
      followers: 12800000,
      description: 'We empower every person and every organization on the planet to achieve more.',
      isFollowing: false,
      employees: 221000,
      openJobs: 1923,
      rating: 4.5
    },
    {
      id: '3',
      name: 'Apple',
      logo: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      industry: 'Technology',
      size: '100,000+ employees',
      location: 'Cupertino, CA',
      followers: 18900000,
      description: 'Apple designs and creates iPod and iTunes, Mac laptop and desktop computers, and more.',
      isFollowing: true,
      employees: 164000,
      openJobs: 1456,
      rating: 4.3
    },
    {
      id: '4',
      name: 'Meta',
      logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      industry: 'Technology',
      size: '50,000-100,000 employees',
      location: 'Menlo Park, CA',
      followers: 8900000,
      description: 'Meta builds technologies that help people connect, find communities, and grow businesses.',
      isFollowing: false,
      employees: 77805,
      openJobs: 892,
      rating: 4.1
    },
    {
      id: '5',
      name: 'Netflix',
      logo: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      industry: 'Entertainment',
      size: '10,000-50,000 employees',
      location: 'Los Gatos, CA',
      followers: 5600000,
      description: 'Netflix is the world\'s leading streaming entertainment service with over 230 million members.',
      isFollowing: true,
      employees: 12800,
      openJobs: 234,
      rating: 4.2
    },
    {
      id: '6',
      name: 'Stripe',
      logo: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      industry: 'Financial Services',
      size: '1,000-5,000 employees',
      location: 'San Francisco, CA',
      followers: 890000,
      description: 'Stripe builds economic infrastructure for the internet.',
      isFollowing: false,
      employees: 4000,
      openJobs: 156,
      rating: 4.6
    }
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedFilter === 'following') {
      return matchesSearch && company.isFollowing;
    }
    if (selectedFilter === 'recommended') {
      return matchesSearch && !company.isFollowing;
    }
    return matchesSearch;
  });

  const handleFollow = (companyId: string) => {
    // In a real app, this would update the company's following status
    console.log('Toggle follow for company:', companyId);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
            <p className="text-gray-600 mt-1">Discover and follow companies you're interested in</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Create Company Page
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search companies"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedFilter('following')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedFilter === 'following'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Following
            </button>
            <button
              onClick={() => setSelectedFilter('recommended')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedFilter === 'recommended'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Recommended
            </button>
          </div>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((company) => (
          <div key={company.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            {/* Company Header */}
            <div className="h-20 bg-gradient-to-r from-primary-500 to-primary-600 relative">
              <div className="absolute -bottom-6 left-4">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-12 h-12 rounded border-2 border-white bg-white"
                />
              </div>
            </div>

            <div className="pt-8 p-4">
              {/* Company Info */}
              <div className="mb-4">
                <button
                  onClick={() => onSelectCompany(company.id)}
                  className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors text-left"
                >
                  {company.name}
                </button>
                <p className="text-sm text-gray-600">{company.industry}</p>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <MapPin className="w-3 h-3 mr-1" />
                  {company.location}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{company.employees.toLocaleString()} employees</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span>{company.openJobs} jobs</span>
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="flex items-center text-gray-600">
                    <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
                    <span>{company.rating} • {(company.followers / 1000000).toFixed(1)}M followers</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                {company.description}
              </p>

              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => handleFollow(company.id)}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                    company.isFollowing
                      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {company.isFollowing ? 'Following' : 'Follow'}
                </button>
                <button
                  onClick={() => onSelectCompany(company.id)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Building className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
          <p className="text-gray-600">Try adjusting your search terms or filters.</p>
        </div>
      )}
    </div>
  );
};

export default CompaniesPage;