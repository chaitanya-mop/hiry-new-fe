import React from 'react';
import PageHero from '../common/PageHero';
import { 
  Briefcase, 
  FileText, 
  Award, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Users, 
  Eye, 
  Target, 
  Star, 
  Calendar, 
  ArrowRight, 
  Plus, 
  BarChart3, 
  MapPin,
  DollarSign,
  Building,
  Heart,
  Bookmark,
  Send,
  Sparkles,
  Bot,
  Bell,
  MessageSquare
} from 'lucide-react';
import { LineChart, DonutChart, BarChart, ProgressRing, MetricCard } from '../charts/ChartComponents';
import type { Page } from '../../App';

interface DashboardProps {
  onPageChange: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onPageChange }) => {
  // Sample data for charts
  const applicationTrendData = [
    { label: 'Jan', value: 12 },
    { label: 'Feb', value: 19 },
    { label: 'Mar', value: 15 },
    { label: 'Apr', value: 25 },
    { label: 'May', value: 22 },
    { label: 'Jun', value: 30 }
  ];

  const applicationStatusData = [
    { label: 'Applied', value: 45, color: '#3b82f6' },
    { label: 'Interview', value: 25, color: '#f59e0b' },
    { label: 'Offer', value: 15, color: '#10b981' },
    { label: 'Rejected', value: 15, color: '#ef4444' }
  ];

  const recentApplications = [
    {
      id: '1',
      company: 'Google',
      position: 'Senior Software Engineer',
      logo: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
      status: 'Interview Scheduled',
      statusColor: 'text-orange-600 bg-orange-50',
      appliedDate: '2 days ago',
      nextStep: 'Technical Interview on Jan 25'
    },
    {
      id: '2',
      company: 'Microsoft',
      position: 'Product Manager',
      logo: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
      status: 'Under Review',
      statusColor: 'text-blue-600 bg-blue-50',
      appliedDate: '5 days ago',
      nextStep: 'Waiting for response'
    },
    {
      id: '3',
      company: 'Apple',
      position: 'UX Designer',
      logo: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
      status: 'Offer Received',
      statusColor: 'text-green-600 bg-green-50',
      appliedDate: '1 week ago',
      nextStep: 'Respond by Jan 30'
    }
  ];

  const quickActions = [
    {
      title: 'Browse Jobs',
      description: 'Find new opportunities',
      icon: Briefcase,
      action: () => onPageChange('jobs'),
      color: 'hero-gradient-blue'
    },
    {
      title: 'Update Profile',
      description: 'Enhance your visibility',
      icon: Users,
      action: () => onPageChange('profile'),
      color: 'hero-gradient'
    },
    {
      title: 'Manage Skills',
      description: 'Add or update skills',
      icon: Award,
      action: () => onPageChange('skills'),
      color: 'hero-gradient-green'
    }
  ];

  return (
    <div>
      <PageHero
        title="Welcome back, Sarah"
        subtitle="Job search overview and opportunities"
        kpis={[
          { label: 'Complete', value: '97%', color: 'green' },
          { label: 'Applications', value: '24', color: 'blue' },
          { label: 'Interviews', value: '5', color: 'orange' },
          { label: 'Response', value: '32%', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="browse" onClick={() => onPageChange('jobs')} className="btn btn--secondary">Browse</button>,
          <button key="update" onClick={() => onPageChange('profile')} className="btn btn--primary">Update</button>
        ]}
      />

      <div className="page">
        {/* Quick Actions */}
        <section className="section">
          <div className="card card--elevated">
            <div className="card__head">
              <h2 className="card__title">Quick Actions</h2>
            </div>
            <div className="card__body">
              <div className="auto-grid">
            {quickActions.map((action, index) => (
                <button
                key={index}
                onClick={action.action}
                  className="card card--interactive"
                >
                      <div className="p-6">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                            <action.icon className="w-5 h-5 text-primary-600" />
                          </div>
                          <div>
                            <div className="font-semibold text-lg text-gray-900">{action.title}</div>
                            <div className="text-sm text-gray-600">{action.description}</div>
                          </div>
                        </div>
                      </div>
              </button>
            ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="section">
          <div className="auto-grid">
            <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                  <p className="metric__label">Applications Sent</p>
                  <p className="metric__value">24</p>
                <p className="text-sm text-emerald-600 font-medium">+3 this week</p>
              </div>
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

            <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                  <p className="metric__label">Interviews</p>
                  <p className="metric__value">5</p>
                <p className="text-sm text-emerald-600 font-medium">+2 this week</p>
              </div>
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>

            <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                  <p className="metric__label">Job Matches</p>
                  <p className="metric__value">127</p>
                <p className="text-sm text-emerald-600 font-medium">+15 new</p>
              </div>
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </div>

            <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                  <p className="metric__label">Profile Views</p>
                  <p className="metric__value">89</p>
                <p className="text-sm text-emerald-600 font-medium">+12 this week</p>
              </div>
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Charts Section */}
        <section className="section">
          <div className="auto-grid">
            <div className="card chart-card">
              <div className="card__head">
                <h3 className="card__title">
                <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
                Application Trend
              </h3>
              </div>
              <div className="card__body">
                <LineChart data={applicationTrendData} color="#3b82f6" height={200} />
              </div>
            </div>

            <div className="card chart-card">
              <div className="card__head">
                <h3 className="card__title">
                <Target className="w-4 h-4 mr-2 text-emerald-600" />
                Application Status
              </h3>
              </div>
              <div className="card__body">
                <DonutChart data={applicationStatusData} size={160} />
              </div>
            </div>
          </div>
        </section>

        {/* Recent Applications */}
        <section className="section">
          <div className="card card--elevated">
            <div className="card__head">
              <div className="flex items-center justify-between">
                <h2 className="card__title">Recent Applications</h2>
                <button 
                onClick={() => onPageChange('jobs')}
                  className="btn btn--ghost text-primary-600 hover:text-primary-700 flex items-center"
              >
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
              </div>
            </div>
            <div className="card__body">
              <div className="divide-y divide-gray-100">
            {recentApplications.map((application) => (
                <div key={application.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <img
                    src={application.logo}
                    alt={application.company}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{application.position}</h3>
                    <p className="text-primary-600 font-medium">{application.company}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <span>Applied {application.appliedDate}</span>
                      <span className={`badge ${application.statusColor}`}>
                        {application.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Next: {application.nextStep}</p>
                  </div>
                </div>
              </div>
            ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;