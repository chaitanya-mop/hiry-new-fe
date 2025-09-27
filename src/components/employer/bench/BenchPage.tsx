import React, { useState, useEffect } from 'react';
import PageHero from '../../common/PageHero';
import { Users, Target, Send, BarChart3, Settings, TrendingUp, Clock, Award } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import CandidatesTab from './CandidatesTab';
import MatchesTab from './MatchesTab';
import SubmissionsTab from './SubmissionsTab';
import ReportsTab from './ReportsTab';
import SettingsTab from './SettingsTab';
import { listBenchCandidates, listSubmissions, getReports } from '../../../lib/bench';

type BenchTab = 'candidates' | 'matches' | 'submissions' | 'reports' | 'settings';

const BenchPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<BenchTab>('candidates');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);
  const [stats, setStats] = useState({
    totalCandidates: 0,
    matches24h: 0,
    submissions7d: 0
  });

  // Only employers can access this feature
  if (user?.userType !== 'employer') {
    return (
      <div className="page-container section-spacing">
        <div className="container-narrow">
          <div className="card-elevated p-12 text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="heading-lg mb-4">Access Denied</h2>
            <p className="text-body">The Bench is only available to employers.</p>
          </div>
        </div>
      </div>
    );
  }

  // Load stats on mount
  useEffect(() => {
    loadStats();
    
    // Get tab and candidate from URL
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab') as BenchTab;
    const candidate = params.get('candidate');
    
    if (tab && ['candidates', 'matches', 'submissions', 'reports', 'settings'].includes(tab)) {
      setActiveTab(tab);
    }
    
    if (candidate) {
      setSelectedCandidateId(candidate);
    }
  }, []);

  // Update URL when tab or candidate changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeTab !== 'candidates') params.set('tab', activeTab);
    if (selectedCandidateId) params.set('candidate', selectedCandidateId);
    
    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [activeTab, selectedCandidateId]);

  const loadStats = async () => {
    try {
      const [candidates, submissions, reports] = await Promise.all([
        listBenchCandidates(),
        listSubmissions(),
        getReports({ dateFrom: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() })
      ]);
      
      setStats({
        totalCandidates: candidates.length,
        matches24h: Math.floor(Math.random() * 15) + 5, // Mock matches in last 24h
        submissions7d: submissions.length
      });
    } catch (error) {
      console.error('Failed to load bench stats:', error);
    }
  };

  const handleTabChange = (tab: BenchTab) => {
    setActiveTab(tab);
    if (tab !== 'matches') {
      setSelectedCandidateId(null);
    }
  };

  const handleCandidateSelect = (candidateId: string) => {
    setSelectedCandidateId(candidateId);
    setActiveTab('matches');
    
    // Remember last candidate
    localStorage.setItem('bench.lastCandidateId', candidateId);
  };

  const tabs = [
    { id: 'candidates' as BenchTab, icon: Users, label: 'Candidates', count: stats.totalCandidates },
    { id: 'matches' as BenchTab, icon: Target, label: 'Matches', count: stats.matches24h },
    { id: 'submissions' as BenchTab, icon: Send, label: 'Submissions', count: stats.submissions7d },
    { id: 'reports' as BenchTab, icon: BarChart3, label: 'Reports' },
    { id: 'settings' as BenchTab, icon: Settings, label: 'Settings' }
  ];

  return (
    <div>
      <PageHero
        title="The Bench"
        subtitle="Candidate bench and submissions"
        kpis={[
          { label: 'Candidates', value: stats.totalCandidates, color: 'blue' },
          { label: 'Matches', value: stats.matches24h, color: 'green' },
          { label: 'Submissions', value: stats.submissions7d, color: 'orange' },
          { label: 'Success', value: '23%', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="import" className="btn-secondary">Import</button>,
          <button key="add" className="btn-primary">Add</button>
        ]}
      />

      <div className="page-container section-spacing">
        {/* Tab Navigation */}
        <div className="card-elevated">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-600 hover:text-primary-600'
                  }`}
                  aria-label={`${tab.label} tab`}
                >
                  <div className="flex items-center space-x-2">
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs tabular-nums">
                        {tab.count}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {activeTab === 'candidates' && (
              <CandidatesTab onCandidateSelect={handleCandidateSelect} />
            )}
            {activeTab === 'matches' && (
              <MatchesTab 
                selectedCandidateId={selectedCandidateId}
                onCandidateSelect={handleCandidateSelect}
              />
            )}
            {activeTab === 'submissions' && (
              <SubmissionsTab />
            )}
            {activeTab === 'reports' && (
              <ReportsTab />
            )}
            {activeTab === 'settings' && (
              <SettingsTab />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenchPage;