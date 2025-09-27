import React from 'react';
import PageHero from '../common/PageHero';
import { Users, Briefcase, Eye, TrendingUp, Clock, CheckCircle, AlertCircle, FileText, Award, Search, BarChart3, Target, Plus, ArrowRight, Zap, Star } from 'lucide-react';
import { LineChart, DonutChart, BarChart, MetricCard } from '../charts/ChartComponents';
import type { Page } from '../../App';

interface EmployerDashboardProps {
  onPageChange: (page: Page) => void;
}

const EmployerDashboard: React.FC<EmployerDashboardProps> = ({ onPageChange }) => {
  // Sample analytics data
  const hiringTrendData = [
    { label: 'Jan', value: 12 },
    { label: 'Feb', value: 18 },
    { label: 'Mar', value: 25 },
    { label: 'Apr', value: 22 },
    { label: 'May', value: 30 },
    { label: 'Jun', value: 28 }
  ];

  const candidateSourceData = [
    { label: 'Direct Apply', value: 45, color: '#3b82f6' },
    { label: 'Referrals', value: 30, color: '#10b981' },
    { label: 'Recruiters', value: 15, color: '#f59e0b' },
    { label: 'Social Media', value: 10, color: '#8b5cf6' }
  ];

  const skillDemandData = [
    { label: 'React', value: 85, color: '#61dafb' },
    { label: 'Python', value: 78, color: '#3776ab' },
    { label: 'AWS', value: 65, color: '#ff9900' },
    { label: 'Leadership', value: 72, color: '#ed0055' }
  ];

  const stats = [
    {
      title: 'Active Job Postings',
      value: '12',
      change: '+2 this week',
      icon: Briefcase,
      color: 'blue' as const,
      trend: 'up' as const
    },
    {
      title: 'Resume Views',
      value: '156',
      change: '+23 this week',
      icon: Eye,
      color: 'green' as const,
      trend: 'up' as const
    },
    {
      title: 'Applications Received',
      value: '89',
      change: '+15 new',
      icon: FileText,
      color: 'orange' as const,
      trend: 'up' as const
    },
    {
      title: 'Candidates Contacted',
      value: '34',
      change: '+8 this week',
      icon: Users,
      color: 'purple' as const,
      trend: 'up' as const
    }
  ];

  const recentApplications = [
    {
      id: '1',
      candidate: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      position: 'Senior Product Designer',
      skills: ['React', 'Figma', 'User Research'],
      experience: '8 years',
      appliedDate: '2 days ago',
      status: 'New Application',
      statusColor: 'badge-info',
      matchScore: 95
    },
    {
      id: '2',
      candidate: 'Michael Chen',
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      position: 'Frontend Developer',
      skills: ['JavaScript', 'React', 'TypeScript'],
      experience: '5 years',
      appliedDate: '1 day ago',
      status: 'Reviewed',
      statusColor: 'badge-success',
      matchScore: 88
    },
    {
      id: '3',
      candidate: 'Emily Rodriguez',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      position: 'UX Researcher',
      skills: ['User Research', 'Data Analysis', 'Figma'],
      experience: '6 years',
      appliedDate: '3 days ago',
      status: 'Interview Scheduled',
      statusColor: 'badge-warning',
      matchScore: 92
    }
  ];

  const topSkillsInDemand = [
    { skill: 'React.js', candidates: 234, avgExperience: '4.2 years', growth: '+12%' },
    { skill: 'Python', candidates: 189, avgExperience: '3.8 years', growth: '+8%' },
    { skill: 'AWS', candidates: 156, avgExperience: '3.5 years', growth: '+15%' },
    { skill: 'Product Design', candidates: 98, avgExperience: '5.1 years', growth: '+6%' }
  ];

  const quickActions = [
    {
      title: 'Find Talent',
      description: 'Search through thousands of qualified candidates',
      icon: Search,
      color: 'hero-gradient-blue',
      action: () => onPageChange('resume-search')
    },
    {
      title: 'Post New Job',
      description: 'Create a new job posting to attract candidates',
      icon: Plus,
      color: 'hero-gradient',
      action: () => onPageChange('post-job')
    },
    {
      title: 'Smart Screen',
      description: 'Create skill assessments for candidates',
      icon: Target,
      color: 'hero-gradient-purple',
      action: () => onPageChange('smart-screen')
    }
  ];

  return (
    <div>
      <PageHero
        title="Welcome back, TechCorp"
        subtitle="Manage hiring and find talent"
        kpis={[
          { label: 'Jobs', value: '12', color: 'blue' },
          { label: 'Views', value: '156', color: 'green' },
          { label: 'Applications', value: '89', color: 'orange' },
          { label: 'Candidates', value: '34', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="search" onClick={() => onPageChange('resume-search')} className="btn btn--secondary">Find</button>,
          <button key="post" onClick={() => onPageChange('post-job')} className="btn btn--primary">Post</button>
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

        {/* Stats Grid */}
        <section className="section">
          <div className="auto-grid">
            {stats.map((stat, index) => (
              <div key={index} className="metric-card">
                <MetricCard
                  title={stat.title}
                  value={stat.value}
                  change={stat.change}
                  trend={stat.trend}
                  icon={<stat.icon className="w-6 h-6" />}
                  color={stat.color}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Analytics Dashboard */}
        <section className="section">
          <div className="auto-grid">
            <div className="lg:col-span-3 space-y-6">
              {/* Analytics Charts */}
              <div className="auto-grid">
                <div className="card chart-card">
                  <div className="card__head">
                    <h3 className="card__title">
                      <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
                      Hiring Trend
                    </h3>
                  </div>
                  <div className="card__body">
                    <LineChart data={hiringTrendData} color="#3b82f6" height={200} />
                  </div>
                </div>

                <div className="card chart-card">
                  <div className="card__head">
                    <h3 className="card__title">
                      <Target className="w-4 h-4 mr-2 text-emerald-600" />
                      Candidate Sources
                    </h3>
                  </div>
                  <div className="card__body">
                    <DonutChart data={candidateSourceData} size={160} />
                  </div>
                </div>

                <div className="card chart-card">
                  <div className="card__head">
                    <h3 className="card__title">
                      <BarChart3 className="w-4 h-4 mr-2 text-purple-600" />
                      Skills in Demand
                    </h3>
                  </div>
                  <div className="card__body">
                    <BarChart data={skillDemandData} height={200} />
                  </div>
                </div>
              </div>

              {/* Recent Applications */}
              <div className="card card--elevated">
                <div className="card__head">
                  <div className="flex items-center justify-between">
                    <h2 className="card__title">Recent Applications</h2>
                    <button className="btn btn--ghost text-primary-600 hover:text-primary-700 flex items-center">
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
                            src={application.avatar}
                            alt={application.candidate}
                            className="w-12 h-12 rounded-lg object-cover shadow-sm flex-shrink-0"
                          />
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="card__title truncate-1">{application.candidate}</h3>
                              <span className="badge badge-success flex items-center">
                                <Star className="w-3 h-3 mr-1 fill-current" />
                                {application.matchScore}% match
                              </span>
                              <span className={`badge ${application.statusColor}`}>
                                {application.status}
                              </span>
                            </div>
                            <p className="card__subtitle truncate-1">{application.position}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                              <span>{application.experience} experience</span>
                              <span>Applied {application.appliedDate}</span>
                            </div>
                            <div className="chip-group mt-3">
                              {application.skills.map((skill, skillIndex) => (
                                <span key={skillIndex} className="chip chip--info truncate-1">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="card__actions">
                            <button className="btn btn--primary">
                              View Profile
                            </button>
                            <button className="btn btn--secondary">
                              Contact
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 sticky-rail">
              {/* Skills Analytics */}
              <div className="card card--elevated">
                <div className="card__head">
                  <div className="flex items-center justify-between">
                    <h3 className="card__title">Top Skills Available</h3>
                    <button 
                      onClick={() => onPageChange('resume-search')}
                      className="btn btn--ghost text-primary-600"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="card__body">
                  <div className="space-y-4">
                    {topSkillsInDemand.map((skill, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-gray-900">{skill.skill}</h4>
                            <span className="badge badge-success">
                              {skill.growth}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm text-gray-600">
                            <span>{skill.candidates} candidates</span>
                            <span>Avg: {skill.avgExperience}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => onPageChange('resume-search')}
                    className="w-full mt-4 btn btn--primary"
                  >
                    Search All Candidates
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="card card--elevated">
                <div className="card__head">
                  <h3 className="card__title">Hiring Pipeline</h3>
                </div>
                <div className="card__body">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Eye className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">Profile Views</div>
                          <div className="text-sm text-gray-600">This week</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="metric__value text-blue-600">156</div>
                        <div className="text-xs text-emerald-600 font-medium">+23%</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">Interviews</div>
                          <div className="text-sm text-gray-600">Scheduled</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="metric__value text-emerald-600">12</div>
                        <div className="text-xs text-emerald-600 font-medium">+4 new</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Award className="w-4 h-4 text-purple-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">Offers Sent</div>
                          <div className="text-sm text-gray-600">This month</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="metric__value text-purple-600">8</div>
                        <div className="text-xs text-emerald-600 font-medium">+2 new</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Smart Features */}
              <div className="card card--elevated">
                <div className="card__head">
                  <h3 className="card__title">AI-Powered Tools</h3>
                </div>
                <div className="card__body">
                  <div className="space-y-4">
                    <button 
                      onClick={() => onPageChange('smart-screen')}
                      className="w-full p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                          <Target className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-purple-900">Smart Screen</div>
                          <div className="text-sm text-purple-700">AI skill assessments</div>
                        </div>
                      </div>
                    </button>

                    <button className="w-full p-4 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors text-left">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                          <Zap className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-blue-900">Smart Push</div>
                          <div className="text-sm text-blue-700">Targeted notifications</div>
                        </div>
                      </div>
                    </button>

                    <button 
                      onClick={() => onPageChange('resume-search')}
                      className="w-full p-3 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                          <Search className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-emerald-900">AI Resume Search</div>
                          <div className="text-sm text-emerald-700">Find perfect matches</div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EmployerDashboard;