import React from 'react';
import { Filter, Briefcase, Building, Clock, MapPin, Search } from 'lucide-react';
import { Filters } from '@/types/smartPush';
import CustomSelect from '../common/CustomSelect';

interface SmartFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

const SmartFilters: React.FC<SmartFiltersProps> = ({ filters, onFiltersChange }) => {
  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Manufacturing',
    'Retail', 'Consulting', 'Media', 'Real Estate', 'Non-profit'
  ];

  const roles = [
    'Software Engineer', 'Product Manager', 'Designer', 'Data Scientist',
    'Marketing Manager', 'Sales Representative', 'HR Manager', 'Consultant',
    'Project Manager', 'Business Analyst'
  ];

  const companySizes = [
    { value: 'S', label: 'Startup (1-50)' },
    { value: 'M', label: 'Medium (51-500)' },
    { value: 'L', label: 'Large (501-5000)' },
    { value: 'XL', label: 'Enterprise (5000+)' }
  ];

  const workModes = [
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'onsite', label: 'On-site' }
  ];

  const workModeOptions = workModes.map(mode => ({ value: mode.value, label: mode.label }));

  const handleIndustryToggle = (industry: string) => {
    const current = filters.industry || [];
    const updated = current.includes(industry)
      ? current.filter(i => i !== industry)
      : [...current, industry];
    onFiltersChange({ ...filters, industry: updated });
  };

  const handleRoleToggle = (role: string) => {
    const current = filters.role || [];
    const updated = current.includes(role)
      ? current.filter(r => r !== role)
      : [...current, role];
    onFiltersChange({ ...filters, role: updated });
  };

  const handleKeywordsChange = (keywords: string) => {
    const keywordArray = keywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
    onFiltersChange({ ...filters, keywords: keywordArray });
  };

  return (
    <div className="filter-section">
      <div className="flex items-center space-x-2 mb-6">
        <Filter className="w-5 h-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">Target Filters</h3>
      </div>

      <div className="space-y-6">
        {/* Industry */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Briefcase className="w-4 h-4 inline mr-2" />
            Industry
          </label>
          <div className="flex flex-wrap gap-2">
            {industries.map((industry) => (
              <button
                key={industry}
                onClick={() => handleIndustryToggle(industry)}
                className={`px-3 py-1 text-sm font-medium transition-colors ${
                  filters.industry?.includes(industry)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>

        {/* Role/Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Briefcase className="w-4 h-4 inline mr-2" />
            Role/Title
          </label>
          <div className="flex flex-wrap gap-2">
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => handleRoleToggle(role)}
                className={`px-3 py-1 text-sm font-medium transition-colors ${
                  filters.role?.includes(role)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Experience Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Clock className="w-4 h-4 inline mr-2" />
            Experience Range (years)
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-600 mb-1">Minimum</label>
              <input
                type="number"
                min="0"
                max="50"
                value={filters.minExp || ''}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  minExp: e.target.value ? parseInt(e.target.value) : undefined 
                })}
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">Maximum</label>
              <input
                type="number"
                min="0"
                max="50"
                value={filters.maxExp || ''}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  maxExp: e.target.value ? parseInt(e.target.value) : undefined 
                })}
                className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="50"
              />
            </div>
          </div>
        </div>

        {/* Work Mode */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <MapPin className="w-4 h-4 inline mr-2" />
            Work Mode
          </label>
          <div className="flex space-x-2">
            {workModes.map((mode) => (
              <button
                key={mode.value}
                onClick={() => onFiltersChange({ 
                  ...filters, 
                  workMode: filters.workMode === mode.value ? undefined : mode.value as any
                })}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  filters.workMode === mode.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Company Size */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Building className="w-4 h-4 inline mr-2" />
            Company Size
          </label>
          <div className="grid grid-cols-2 gap-2">
            {companySizes.map((size) => (
              <button
                key={size.value}
                onClick={() => onFiltersChange({ 
                  ...filters, 
                  companySize: filters.companySize === size.value ? undefined : size.value as any
                })}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  filters.companySize === size.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>

        {/* Keywords */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Search className="w-4 h-4 inline mr-2" />
            Keywords
          </label>
          <input
            type="text"
            placeholder="e.g., React, Python, Machine Learning (comma-separated)"
            value={filters.keywords?.join(', ') || ''}
            onChange={(e) => handleKeywordsChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <p className="text-xs text-gray-500 mt-1">Separate multiple keywords with commas</p>
        </div>
      </div>
    </div>
  );
};

export default SmartFilters;