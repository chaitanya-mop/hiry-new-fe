import React, { useState } from 'react';
import { Search, Filter, Calendar, MapPin, Briefcase, Clock, CheckCircle, AlertCircle, XCircle, Eye, MessageSquare, FileText, BarChart3, TrendingUp } from 'lucide-react';
import { LineChart, DonutChart, MetricCard } from './charts/ChartComponents';
import type { Page } from '../App';
import { useAuth } from '../contexts/AuthContext';

interface ApplicationsPageProps {
  onPageChange: (page: Page) => void;
}

const ApplicationsPage: React.FC<ApplicationsPageProps> = ({ onPageChange }) => {
  const { user } = useAuth();
  
  // Only job seekers can view their applications
  if (user?.userType !== 'job-seeker') {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Application Management</h2>
        <p className="text-gray-600">This feature is available for job seekers to track their job applications.</p>
      </div>
    );
  }

  const [statusFilter, setStatusFilter] = useState<'all' | 'applied' | 'interview' | 'offer' | 'rejected'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample analytics data
  const applicationTrendData = [
    { label: 'Week 1', value: 3 },
    { label: 'Week 2', value: 7 },
    { label: 'Week 3', value: 5 },
    { label: 'Week 4', value: 9 },
    { label: 'Week 5', value: 12 },
    { label: 'Week 6', value: 8 }
  ];

  const responseRateData = [
    { label: 'Responded', value: 35, color: '#10b981' },
    { label: 'Pending', value: 45, color: '#f59e0b' },
    { label: 'No Response', value: 20, color: '#ef4444' }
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
    },
    {
      id: '4',
      company: 'Meta',
      position: 'Frontend Developer',
      location: 'Menlo Park, CA',
      appliedDate: '2024-01-08',
      status: 'rejected',
      statusText: 'Not Selected',
      salary: '$120k - $160k',
      nextStep: 'Application closed',
      notes: 'Feedback: Strong technical skills, looking for more React experience.',
      applicationMethod: 'Company Website',
      jobType: 'Full-time'
    },
    {
      id: '5',
      company: 'Netflix',
      position: 'Data Scientist',
      location: 'Los Gatos, CA',
      appliedDate: '2024-01-05',
      status: 'interview',
      statusText: 'Second Round',
      salary: '$160k - $220k',
      nextStep: 'Panel interview on Jan 28',
      notes: 'First round went well. Focus on ML algorithms in next round.',
      applicationMethod: 'AngelList',
      jobType: 'Full-time'
    }
  ];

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
        return 'text-blue-600 bg-blue-50';
      case 'interview':
        return 'text-orange-600 bg-orange-50';
      case 'offer':
        return 'text-green-600 bg-green-50';
      case 'rejected':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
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
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
            <p className="text-gray-600">Track and manage your job applications</p>
          </div>
          <button className="px-4 py-2 bg-primary-600 text-white hover:bg-primary-700 transition-colors font-medium">
            Export Applications
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex space-x-1 mt-4 bg-gray-100 p-1">
          {[
            { key: 'all', label: 'All Applications' },
            { key: 'applied', label: 'Applied' },
            { key: 'interview', label: 'Interview' },
            { key: 'offer', label: 'Offers' },
            { key: 'rejected', label: 'Rejected' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key as any)}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                statusFilter === tab.key
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label} ({statusCounts[tab.key as keyof typeof statusCounts]})
            </button>
          ))}
        </div>
      </div>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Application Trend */}
        <div className="bg-white border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Application Trend</h3>
          </div>
          <LineChart data={applicationTrendData} color="#3b82f6" height={150} />
        </div>

        {/* Response Rate */}
        <div className="bg-white border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-gray-900">Response Rate</h3>
          </div>
          <DonutChart data={responseRateData} size={120} />
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <MetricCard
            title="Success Rate"
            value="23%"
            trend="up"
            change="+5% this month"
            icon={<CheckCircle className="w-6 h-6" />}
            color="green"
          />
          <MetricCard
            title="Avg Response Time"
            value="3.2 days"
            trend="down"
            change="-0.5 days"
            icon={<Clock className="w-6 h-6" />}
            color="blue"
          />
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white border border-gray-200">
        {filteredApplications.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {filteredApplications.map((application) => (
              <div key={application.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {application.position}
                        </h3>
                        <p className="text-primary-600 font-medium">{application.company}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {application.location}
                          </span>
                          <span className="flex items-center">
                            <Briefcase className="w-4 h-4 mr-1" />
                            {application.jobType}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            Applied {new Date(application.appliedDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                          {getStatusIcon(application.status)}
                          <span className="ml-1">{application.statusText}</span>
                        </span>
                        <p className="text-sm text-gray-600 mt-1">{application.salary}</p>
                      </div>
                    </div>

                    {/* Next Step */}
                    <div className="bg-blue-50 border border-blue-200 p-3 mb-3">
                      <div className="flex items-center">
                        <AlertCircle className="w-4 h-4 text-blue-600 mr-2" />
                        <span className="text-sm font-medium text-blue-900">Next Step:</span>
                        <span className="text-sm text-blue-800 ml-1">{application.nextStep}</span>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Notes:</h4>
                      <p className="text-sm text-gray-600">{application.notes}</p>
                    </div>

                    {/* Application Details */}
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        Applied via {application.applicationMethod}
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => console.log('View job:', application.id)}
                          className="px-3 py-1 text-sm border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View Job
                        </button>
                        <button 
                          onClick={() => console.log('Add note to:', application.id)}
                          className="px-3 py-1 text-sm border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Add Note
                        </button>
                        <button 
                          onClick={() => console.log('View resume for:', application.id)}
                          className="px-3 py-1 text-sm border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                        >
                          <FileText className="w-4 h-4 mr-1" />
                          View Resume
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
            <div className="w-16 h-16 bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-600 mb-4">
              {statusFilter === 'all' 
                ? "You haven't applied to any jobs yet." 
                : `No applications with status "${statusFilter}".`}
            </p>
            <button 
              onClick={() => onPageChange('jobs')}
              className="px-4 py-2 bg-primary-600 text-white hover:bg-primary-700 transition-colors font-medium"
            >
              Browse Jobs
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationsPage;