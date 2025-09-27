import React, { useState } from 'react';
import PageHero from '../common/PageHero';
import { Plus, Target, Send, Calendar, BarChart3, Users, Clock, CheckCircle, Edit, Trash2, ArrowRight, Zap, Award, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import NewScreeningPage from '../screening/NewScreeningPage';
import ScreeningConfigPage from '../screening/ScreeningConfigPage';
import ScreeningLivePage from '../screening/ScreeningLivePage';
import CandidateInviteModal from '../screening/CandidateInviteModal';
import ScheduleManagementModal from '../screening/ScheduleManagementModal';
import TestReportsModal from '../screening/TestReportsModal';

const SmartScreenPage: React.FC = () => {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<'list' | 'new' | 'config' | 'live'>('list');
  const [selectedScreeningId, setSelectedScreeningId] = useState<string | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [selectedScreeningForAction, setSelectedScreeningForAction] = useState<any>(null);

  // Only employers can access this feature
  if (user?.userType !== 'employer') {
    return (
      <div className="page-container section-spacing">
        <div className="container-narrow">
          <div className="card-elevated p-12 text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="heading-lg mb-4">Access Denied</h2>
            <p className="text-body">Smart Screen is only available to employers.</p>
          </div>
        </div>
      </div>
    );
  }

  // Mock screenings data
  const screenings = [
    {
      id: 'scr_1',
      title: 'Frontend Developer Assessment',
      clientName: 'TechCorp Solutions',
      jobFunction: 'Frontend Development',
      candidateCount: 5,
      completedCount: 3,
      dueDate: '2024-02-15',
      status: 'active' as const,
      createdAt: '2024-01-20',
      duration: 90,
      averageScore: 87,
      topPerformer: 'Sarah Johnson'
    },
    {
      id: 'scr_2',
      title: 'Full Stack Engineer Screening',
      clientName: 'StartupXYZ',
      jobFunction: 'Full Stack Development',
      candidateCount: 8,
      completedCount: 2,
      dueDate: '2024-02-20',
      status: 'draft' as const,
      createdAt: '2024-01-18',
      duration: 120,
      averageScore: null,
      topPerformer: null
    },
    {
      id: 'scr_3',
      title: 'Senior React Developer Test',
      clientName: 'InnovateCorp',
      jobFunction: 'Frontend Development',
      candidateCount: 3,
      completedCount: 3,
      dueDate: '2024-01-25',
      status: 'completed' as const,
      createdAt: '2024-01-15',
      duration: 90,
      averageScore: 92,
      topPerformer: 'Emily Rodriguez'
    }
  ];

  // Mock candidates data for invitations
  const mockCandidates = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      title: 'Senior Frontend Developer',
      experience: '8 years',
      location: 'San Francisco, CA',
      status: 'not-started' as const
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      title: 'Full Stack Developer',
      experience: '6 years',
      location: 'Seattle, WA',
      status: 'not-started' as const
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@email.com',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      title: 'React Developer',
      experience: '4 years',
      location: 'Austin, TX',
      status: 'not-started' as const
    }
  ];

  const handleScreeningCreated = (screeningId: string) => {
    setSelectedScreeningId(screeningId);
    setCurrentView('config');
  };

  const handleGoLive = (screeningId: string) => {
    setSelectedScreeningId(screeningId);
    setCurrentView('live');
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedScreeningId(null);
  };

  const handleInviteCandidates = (screening: any) => {
    setSelectedScreeningForAction(screening);
    setShowInviteModal(true);
  };

  const handleManageSchedule = (screening: any) => {
    setSelectedScreeningForAction(screening);
    setShowScheduleModal(true);
  };

  const handleViewReports = (screening: any) => {
    setSelectedScreeningForAction(screening);
    setShowReportsModal(true);
  };

  const handleSendInvites = async (candidateIds: string[], customMessage?: string) => {
    console.log('Sending invites to:', candidateIds, 'with message:', customMessage);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setShowInviteModal(false);
  };

  const getStatusColor = (status: 'draft' | 'active' | 'completed') => {
    switch (status) {
      case 'active':
        return 'badge-info';
      case 'completed':
        return 'badge-success';
      default:
        return 'badge-neutral';
    }
  };

  const getStatusText = (status: 'draft' | 'active' | 'completed') => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'completed':
        return 'Completed';
      default:
        return 'Draft';
    }
  };

  // Render different views based on current state
  if (currentView === 'new') {
    return <NewScreeningPage onScreeningCreated={handleScreeningCreated} />;
  }

  if (currentView === 'config' && selectedScreeningId) {
    return (
      <ScreeningConfigPage
        screeningId={selectedScreeningId}
        onBack={handleBack}
        onGoLive={handleGoLive}
      />
    );
  }

  if (currentView === 'live' && selectedScreeningId) {
    return (
      <ScreeningLivePage
        screeningId={selectedScreeningId}
        onBack={handleBack}
      />
    );
  }

  // Default list view
  return (
    <div>
      <PageHero
        title="Smart Screen"
        subtitle="AI skill assessments"
        kpis={[
          { label: 'Active', value: screenings.filter(s => s.status === 'active').length, color: 'blue' },
          { label: 'Completed', value: screenings.filter(s => s.status === 'completed').length, color: 'green' },
          { label: 'Candidates', value: screenings.reduce((sum, s) => sum + s.candidateCount, 0), color: 'orange' },
          { label: 'Score', value: `${Math.round(screenings.filter(s => s.averageScore).reduce((sum, s) => sum + (s.averageScore || 0), 0) / screenings.filter(s => s.averageScore).length) || 0}%`, color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="reports" className="btn-secondary">Reports</button>,
          <button key="create" onClick={() => setCurrentView('new')} className="btn-primary">Create</button>
        ]}
      />

      <div className="page-container section-spacing">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => setCurrentView('new')}
            className="card card-interactive p-8 text-left hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center">
                <Plus className="w-8 h-8 text-primary-600" />
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Create Test</h3>
            <p className="text-gray-600">Set up new skill tests for candidates</p>
          </button>

          <button className="card card-interactive p-8 text-left hover:shadow-lg transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-blue-600" />
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">View Reports</h3>
            <p className="text-gray-600">See detailed test results and analytics</p>
          </button>

          <button className="card card-interactive p-8 text-left hover:shadow-lg transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-16 h-16 bg-emerald-50 rounded-xl flex items-center justify-center">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Manage Candidates</h3>
            <p className="text-gray-600">Send test invitations and track progress</p>
          </button>
        </div>

        {/* Assessments List */}
        <div className="card-elevated">
          <div className="p-8 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="heading-md">Your Tests</h2>
                <p className="text-body mt-2">Manage and monitor your skill tests</p>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <span className="font-medium">{screenings.filter(s => s.status === 'active').length} Active Tests</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">{screenings.filter(s => s.status === 'completed').length} Completed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  <span className="font-medium">{screenings.filter(s => s.status === 'draft').length} Drafts</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            {screenings.length > 0 ? (
              <div className="space-y-6">
                {screenings.map((screening) => (
                  <div key={screening.id} className="card p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center">
                            <Target className="w-7 h-7 text-primary-600" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="heading-sm">{screening.title}</h3>
                              <span className={`badge ${getStatusColor(screening.status)}`}>
                                {getStatusText(screening.status)}
                              </span>
                            </div>
                            <p className="text-body">{screening.clientName} • {screening.jobFunction}</p>
                          </div>
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div className="bg-gray-50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-gray-900">{screening.candidateCount}</div>
                            <div className="text-sm text-gray-600">Candidates</div>
                          </div>
                          <div className="bg-blue-50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600">{screening.completedCount}</div>
                            <div className="text-sm text-blue-700">Completed</div>
                          </div>
                          <div className="bg-purple-50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-purple-600">{screening.duration}</div>
                            <div className="text-sm text-purple-700">Minutes</div>
                          </div>
                          <div className="bg-emerald-50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-emerald-600">
                              {screening.averageScore || '--'}
                              {screening.averageScore && '%'}
                            </div>
                            <div className="text-sm text-emerald-700">Avg Score</div>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-gray-600">Completion Progress</span>
                            <span className="font-semibold text-gray-900">
                              {Math.round((screening.completedCount / screening.candidateCount) * 100)}%
                            </span>
                          </div>
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ width: `${(screening.completedCount / screening.candidateCount) * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Additional Info */}
                        <div className="flex items-center space-x-6 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            Due: {new Date(screening.dueDate).toLocaleDateString()}
                          </span>
                          {screening.topPerformer && (
                            <span className="flex items-center">
                              <Award className="w-4 h-4 mr-1" />
                              Top: {screening.topPerformer}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex flex-col space-y-3 ml-6">
                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleInviteCandidates(screening)}
                            className="btn-primary text-sm px-4 py-2 flex items-center"
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Invite
                          </button>
                          
                          <button
                            onClick={() => handleManageSchedule(screening)}
                            className="btn-secondary text-sm px-4 py-2 flex items-center"
                          >
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule
                          </button>
                        </div>
                        
                        <div className="flex space-x-3">
                          {(screening.status === 'active' || screening.status === 'completed') && (
                            <button
                              onClick={() => handleViewReports(screening)}
                              className="btn-secondary text-sm px-4 py-2 flex items-center border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            >
                              <BarChart3 className="w-4 h-4 mr-2" />
                              Reports
                            </button>
                          )}
                          
                          {screening.status === 'draft' && (
                            <button
                              onClick={() => {
                                setSelectedScreeningId(screening.id);
                                setCurrentView('config');
                              }}
                              className="btn-secondary text-sm px-4 py-2 flex items-center"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Configure
                            </button>
                          )}
                          {screening.status === 'active' && (
                            <button
                              onClick={() => {
                                setSelectedScreeningId(screening.id);
                                setCurrentView('live');
                              }}
                              className="btn-secondary text-sm px-4 py-2 flex items-center border-blue-200 text-blue-700 hover:bg-blue-50"
                            >
                              <Target className="w-4 h-4 mr-2" />
                              Monitor
                            </button>
                          )}
                          {screening.status === 'completed' && (
                            <button
                              onClick={() => {
                                setSelectedScreeningId(screening.id);
                                setCurrentView('live');
                              }}
                              className="btn-secondary text-sm px-4 py-2 flex items-center border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            >
                              <BarChart3 className="w-4 h-4 mr-2" />
                              Results
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Target className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="empty-state-title">No assessments yet</h3>
                <p className="empty-state-description">
                  Create your first skill assessment to start evaluating candidates with AI-powered precision
                </p>
                <button
                  onClick={() => setCurrentView('new')}
                  className="btn-primary flex items-center"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create Your First Assessment
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Send className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="heading-sm mb-3">Smart Invitations</h3>
            <p className="text-body text-sm">Personalized assessment invitations with automated reminders and progress tracking</p>
          </div>
          
          <div className="card p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="heading-sm mb-3">Schedule Management</h3>
            <p className="text-body text-sm">Coordinate assessment schedules with intelligent time slot management and availability tracking</p>
          </div>
          
          <div className="card p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="heading-sm mb-3">Advanced Analytics</h3>
            <p className="text-body text-sm">Comprehensive insights with AI-powered analysis, skill breakdowns, and performance metrics</p>
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedScreeningForAction && (
        <>
          <CandidateInviteModal
            isOpen={showInviteModal}
            onClose={() => {
              setShowInviteModal(false);
              setSelectedScreeningForAction(null);
            }}
            candidates={mockCandidates}
            screeningTitle={selectedScreeningForAction.title}
            dueDate={selectedScreeningForAction.dueDate}
            duration={selectedScreeningForAction.duration}
            onSendInvites={handleSendInvites}
          />
          
          <ScheduleManagementModal
            isOpen={showScheduleModal}
            onClose={() => {
              setShowScheduleModal(false);
              setSelectedScreeningForAction(null);
            }}
            screeningTitle={selectedScreeningForAction.title}
            candidates={mockCandidates}
          />
          
          <TestReportsModal
            isOpen={showReportsModal}
            onClose={() => {
              setShowReportsModal(false);
              setSelectedScreeningForAction(null);
            }}
            screeningTitle={selectedScreeningForAction.title}
            screeningId={selectedScreeningForAction.id}
          />
        </>
      )}
    </div>
  );
};

export default SmartScreenPage;