import React, { useState, useEffect } from 'react';
import PageHero from '../common/PageHero';
import { MapPin, Users, Filter, Mail, Send, Pause, Play, BarChart3, Target, Zap, Globe, Calendar, Clock, AlertTriangle, CheckCircle, Eye, Download, Share, Settings, RefreshCw, ArrowRight, ArrowLeft, Plus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import USMap from '../map/USMap';
import SmartFilters from '../filters/SmartFilters';
import ResumeUploader from '../compose/ResumeUploader';
import TemplateEditor from '../compose/TemplateEditor';
import ChannelToggles from '../compose/ChannelToggles';
import ThrottleSettings from '../compose/ThrottleSettings';
import ReviewCard from '../review/ReviewCard';
import RunStats from '../run/RunStats';
import RunActivityTable from '../run/RunActivityTable';
import { 
  getStates, 
  getCitiesByState, 
  getZipsByCity, 
  searchRecruiters, 
  getTemplates, 
  createCampaign, 
  pauseCampaign, 
  resumeCampaign,
  getCampaignStats,
  getCampaignActivity
} from '../../lib/smartPushApi';
import type {
  StateData, 
  City, 
  Zip, 
  Selection, 
  Filters, 
  Template, 
  Campaign, 
  CampaignStats, 
  Activity 
} from '../../types/smartPush';

const SmartPushPage: React.FC = () => {
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'campaign' | 'history'>('campaign');
  // Only job seekers can access Smart Push
  if (user?.userType !== 'job-seeker') {
    return (
      <div className="page-container section-spacing">
        <div className="container-narrow">
          <div className="card-elevated p-8 text-center">
            <h2 className="heading-md mb-4">Smart Push Technology</h2>
            <p className="text-body">This feature is available for job seekers to distribute their resumes intelligently.</p>
          </div>
        </div>
      </div>
    );
  }

  const [currentStep, setCurrentStep] = useState<'target' | 'compose' | 'review' | 'run'>('target');
  const [states, setStates] = useState<StateData[]>([]);
  const [cities, setCities] = useState<Record<string, City[]>>({});
  const [zips, setZips] = useState<Record<string, Zip[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [activeCampaign, setActiveCampaign] = useState<Campaign | null>(null);
  const [campaignStats, setCampaignStats] = useState<CampaignStats | null>(null);
  const [campaignActivity, setCampaignActivity] = useState<Activity[]>([]);

  // Mock campaign history data
  const campaignHistory = [
    {
      id: 'cmp_001',
      title: 'Frontend Developer Outreach',
      createdAt: '2024-01-15T10:30:00Z',
      status: 'completed' as const,
      stats: {
        total: 1250,
        sent: 1200,
        delivered: 1140,
        opened: 399,
        replied: 48,
        bounced: 60,
        suppressed: 50
      },
      targetStates: ['CA', 'NY', 'TX'],
      duration: '7 days'
    },
    {
      id: 'cmp_002',
      title: 'React Developer Campaign',
      createdAt: '2024-01-08T14:15:00Z',
      status: 'completed' as const,
      stats: {
        total: 890,
        sent: 850,
        delivered: 808,
        opened: 283,
        replied: 34,
        bounced: 42,
        suppressed: 40
      },
      targetStates: ['CA', 'WA'],
      duration: '5 days'
    },
    {
      id: 'cmp_003',
      title: 'Senior Designer Outreach',
      createdAt: '2024-01-01T09:00:00Z',
      status: 'completed' as const,
      stats: {
        total: 650,
        sent: 620,
        delivered: 589,
        opened: 206,
        replied: 25,
        bounced: 31,
        suppressed: 30
      },
      targetStates: ['CA', 'NY'],
      duration: '4 days'
    }
  ];

  // Form state
  const [selection, setSelection] = useState<Selection>({
    states: [],
    cities: [],
    zips: []
  });

  const [filters, setFilters] = useState<Filters>({});
  const [audienceSize, setAudienceSize] = useState(0);
  const [dedupeCount, setDedupeCount] = useState(0);
  const [suppressedCount, setSuppressedCount] = useState(0);

  const [selectedFile, setSelectedFile] = useState<{ fileId: string; filename: string } | null>(null);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [channels, setChannels] = useState({
    email: true,
    ats: false,
    inmail: false
  });

  const [throttle, setThrottle] = useState({
    dailyCap: 150,
    perDomainPerHour: 20,
    cooldownDays: 7
  });

  const [compliance, setCompliance] = useState({
    canSpamFooter: true,
    useSuppressionList: true
  });

  // Load initial data
  useEffect(() => {
    loadStates();
    loadTemplates();
  }, []);

  // Load campaign data if we have an active campaign
  useEffect(() => {
    if (activeCampaign) {
      loadCampaignStats();
      loadCampaignActivity();
      
      // Set up polling for live updates
      const interval = setInterval(() => {
        loadCampaignStats();
        loadCampaignActivity();
      }, 10000); // Update every 10 seconds
      
      return () => clearInterval(interval);
    }
  }, [activeCampaign]);

  const loadStates = async () => {
    try {
      const data = await getStates();
      setStates(data);
    } catch (error) {
      console.error('Failed to load states:', error);
    }
  };

  const loadTemplates = async () => {
    try {
      const data = await getTemplates();
      setTemplates(data);
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const loadCampaignStats = async () => {
    if (!activeCampaign) return;
    
    try {
      const stats = await getCampaignStats(activeCampaign.id);
      setCampaignStats(stats);
    } catch (error) {
      console.error('Failed to load campaign stats:', error);
    }
  };

  const loadCampaignActivity = async () => {
    if (!activeCampaign) return;
    
    try {
      const activity = await getCampaignActivity(activeCampaign.id, 0, 50);
      setCampaignActivity(activity);
    } catch (error) {
      console.error('Failed to load campaign activity:', error);
    }
  };

  const handleStateClick = async (stateCode: string) => {
    const newStates = selection.states.includes(stateCode)
      ? selection.states.filter(s => s !== stateCode)
      : [...selection.states, stateCode];
    
    setSelection(prev => ({ ...prev, states: newStates }));
    
    // Load cities for newly selected states
    if (!selection.states.includes(stateCode) && !cities[stateCode]) {
      try {
        const stateCities = await getCitiesByState(stateCode);
        setCities(prev => ({ ...prev, [stateCode]: stateCities }));
      } catch (error) {
        console.error('Failed to load cities:', error);
      }
    }
  };

  const handleSearch = async () => {
    setIsLoading(true);
    try {
      const result = await searchRecruiters(selection, filters, 1000, 0);
      setAudienceSize(result.total);
      
      // Mock dedupe and suppression counts
      setDedupeCount(Math.floor(result.total * 0.05));
      setSuppressedCount(Math.floor(result.total * 0.03));
    } catch (error) {
      console.error('Failed to search recruiters:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLaunchCampaign = async () => {
    if (!selectedFile) {
      alert('Please upload a resume first');
      return;
    }

    setIsLoading(true);
    try {
      const campaignData = {
        selection,
        filters,
        templates,
        channels,
        throttle,
        compliance,
        status: 'running' as const
      };

      const campaign = await createCampaign(campaignData);
      setActiveCampaign(campaign);
      setCurrentStep('run');
    } catch (error) {
      console.error('Failed to launch campaign:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePauseCampaign = async () => {
    if (!activeCampaign) return;
    
    try {
      await pauseCampaign(activeCampaign.id);
      setActiveCampaign(prev => prev ? { ...prev, status: 'paused' } : null);
    } catch (error) {
      console.error('Failed to pause campaign:', error);
    }
  };

  const handleResumeCampaign = async () => {
    if (!activeCampaign) return;
    
    try {
      await resumeCampaign(activeCampaign.id);
      setActiveCampaign(prev => prev ? { ...prev, status: 'running' } : null);
    } catch (error) {
      console.error('Failed to resume campaign:', error);
    }
  };

  // Create state data for map
  const stateData = states.reduce((acc, state) => {
    acc[state.state] = {
      count: state.recruiterCount,
      cities: cities[state.state] || []
    };
    return acc;
  }, {} as Record<string, { count: number; cities: any[] }>);

  // Create city names lookup
  const cityNames = Object.values(cities).flat().reduce((acc, city) => {
    acc[city.id] = city.name;
    return acc;
  }, {} as Record<string, string>);

  const stepTitles = {
    target: 'Target Selection',
    compose: 'Compose Campaign',
    review: 'Review & Launch',
    run: 'Campaign Running'
  };

  const steps = ['target', 'compose', 'review', 'run'];
  const currentStepIndex = steps.indexOf(currentStep);

  return (
    <div>
      <PageHero
        title="Smart Push"
        subtitle="AI resume distribution"
        kpis={[
          { label: 'States', value: selection.states.length, color: 'blue' },
          { label: 'Recruiters', value: audienceSize > 999 ? `${(audienceSize/1000).toFixed(1)}k` : audienceSize.toString(), color: 'green' },
          { label: 'Step', value: `${currentStepIndex + 1}/4`, color: 'orange' },
          { label: 'Targets', value: (audienceSize - dedupeCount - suppressedCount) > 999 ? `${((audienceSize - dedupeCount - suppressedCount)/1000).toFixed(1)}k` : (audienceSize - dedupeCount - suppressedCount).toString(), color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="history" onClick={() => setActiveTab('history')} className="btn-secondary">History</button>,
          <button key="new" onClick={() => setActiveTab('campaign')} className="btn-primary">Campaign</button>
        ]}
      />

      {/* Persistent Action Strip */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg z-40 lg:left-72">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {/* Step Indicator */}
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  currentStep === 'target' ? 'bg-primary-600' : 'bg-gray-300'
                }`} />
                <div className={`w-3 h-3 rounded-full ${
                  currentStep === 'compose' ? 'bg-primary-600' : 'bg-gray-300'
                }`} />
                <div className={`w-3 h-3 rounded-full ${
                  currentStep === 'review' ? 'bg-primary-600' : 'bg-gray-300'
                }`} />
                <div className={`w-3 h-3 rounded-full ${
                  currentStep === 'run' ? 'bg-primary-600' : 'bg-gray-300'
                }`} />
              </div>
              
              {/* Current Step Info */}
              <div className="hidden md:block">
                <div className="text-sm font-medium text-gray-900">
                  {stepTitles[currentStep]}
                </div>
                <div className="text-xs text-gray-600">
                  Step {currentStepIndex + 1} of {steps.length}
                </div>
              </div>
              
              {/* Progress Info */}
              {currentStep === 'target' && selection.states.length > 0 && (
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-600">{selection.states.length} states selected</span>
                  {audienceSize > 0 && (
                    <span className="text-primary-600 font-medium">
                      • {audienceSize.toLocaleString()} recruiters found
                    </span>
                  )}
                </div>
              )}
              
              {currentStep === 'compose' && selectedFile && (
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-gray-600">Resume attached</span>
                  <span className="text-primary-600 font-medium">
                    • {templates.length} template{templates.length !== 1 ? 's' : ''} ready
                  </span>
                </div>
              )}
              
              {currentStep === 'review' && (
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-600">Ready to launch</span>
                  <span className="text-primary-600 font-medium">
                    • {audienceSize - dedupeCount - suppressedCount} final targets
                  </span>
                </div>
              )}
              
              {currentStep === 'run' && activeCampaign && (
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      activeCampaign.status === 'running' ? 'bg-green-500 animate-pulse' : 'bg-orange-500'
                    }`} />
                    <span className="font-medium text-gray-900">
                      Campaign {activeCampaign.status}
                    </span>
                  </div>
                  {campaignStats && (
                    <span className="text-primary-600 font-medium">
                      {campaignStats.sent.toLocaleString()} sent • {campaignStats.opened} opened
                    </span>
                  )}
                </div>
              )}
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              {currentStep === 'target' && (
                <>
                  <button
                    onClick={handleSearch}
                    disabled={isLoading || selection.states.length === 0}
                    className="btn-secondary flex items-center disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                        Searching...
                      </>
                    ) : (
                      <>
                        <Target className="w-4 h-4 mr-2" />
                        Find Recruiters
                      </>
                    )}
                  </button>
                  {audienceSize > 0 && (
                    <button
                      onClick={() => setCurrentStep('compose')}
                      className="btn-primary flex items-center"
                    >
                      Continue to Compose
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  )}
                </>
              )}
              
              {currentStep === 'compose' && (
                <>
                  <button
                    onClick={() => setCurrentStep('target')}
                    className="btn-secondary"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </button>
                  <button
                    onClick={() => setCurrentStep('review')}
                    disabled={!selectedFile}
                    className="btn-primary flex items-center disabled:opacity-50"
                  >
                    Review Campaign
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </>
              )}
              
              {currentStep === 'review' && (
                <>
                  <button
                    onClick={() => setCurrentStep('compose')}
                    className="btn-secondary"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </button>
                  <button
                    onClick={handleLaunchCampaign}
                    disabled={isLoading}
                    className="btn-primary flex items-center disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Launching...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Launch Campaign
                      </>
                    )}
                  </button>
                </>
              )}
              
              {currentStep === 'run' && activeCampaign && (
                <>
                  {activeCampaign.status === 'running' ? (
                    <button
                      onClick={handlePauseCampaign}
                      className="btn-secondary flex items-center"
                    >
                      <Pause className="w-4 h-4 mr-2" />
                      Pause Campaign
                    </button>
                  ) : (
                    <button
                      onClick={handleResumeCampaign}
                      className="btn-primary flex items-center"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Resume Campaign
                    </button>
                  )}
                  
                  <button className="btn-secondary flex items-center">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </button>
                  
                  <button
                    onClick={() => {
                      setCurrentStep('target');
                      setActiveCampaign(null);
                      setCampaignStats(null);
                      setCampaignActivity([]);
                    }}
                    className="btn-primary"
                  >
                    New Campaign
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="page-container section-spacing">
        {/* Tab Navigation */}
        <div className="card-elevated">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('campaign')}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'campaign'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-primary-600'
                }`}
              >
                <Send className="w-4 h-4 mr-2 inline" />
                New Campaign
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-6 py-4 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'history'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-primary-600'
                }`}
              >
                <BarChart3 className="w-4 h-4 mr-2 inline" />
                Campaign History ({campaignHistory.length})
              </button>
            </nav>
          </div>
        </div>

        {activeTab === 'history' ? (
          /* Campaign History Tab */
          <div className="space-y-6">
            {/* History Header */}
            <div className="card-elevated p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="heading-md">Campaign History</h2>
                  <p className="text-body">View performance of your past Smart Push campaigns</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="btn-secondary flex items-center">
                    <Download className="w-4 h-4 mr-2" />
                    Export All
                  </button>
                  <button 
                    onClick={() => setActiveTab('campaign')}
                    className="btn-primary flex items-center"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    New Campaign
                  </button>
                </div>
              </div>
            </div>

            {/* Campaign History List */}
            <div className="space-y-4">
              {campaignHistory.map((campaign) => {
                const openRate = campaign.stats.delivered > 0 ? (campaign.stats.opened / campaign.stats.delivered) * 100 : 0;
                const replyRate = campaign.stats.opened > 0 ? (campaign.stats.replied / campaign.stats.opened) * 100 : 0;
                const deliveryRate = campaign.stats.sent > 0 ? (campaign.stats.delivered / campaign.stats.sent) * 100 : 0;
                
                return (
                  <div key={campaign.id} className="card-elevated p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{campaign.title}</h3>
                          <span className="badge badge-success">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Completed
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(campaign.createdAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {campaign.duration}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {campaign.targetStates.join(', ')}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="btn-secondary text-sm flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          View Details
                        </button>
                        <button className="btn-secondary text-sm flex items-center">
                          <Download className="w-4 h-4 mr-1" />
                          Export
                        </button>
                      </div>
                    </div>

                    {/* Campaign Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="text-2xl font-bold text-blue-600">{campaign.stats.total.toLocaleString()}</div>
                        <div className="text-xs text-blue-700">Total Targets</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
                        <div className="text-2xl font-bold text-green-600">{campaign.stats.sent.toLocaleString()}</div>
                        <div className="text-xs text-green-700">Messages Sent</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="text-2xl font-bold text-purple-600">{campaign.stats.opened}</div>
                        <div className="text-xs text-purple-700">Opened</div>
                      </div>
                      <div className="text-center p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                        <div className="text-2xl font-bold text-emerald-600">{campaign.stats.replied}</div>
                        <div className="text-xs text-emerald-700">Replies</div>
                      </div>
                    </div>

                    {/* Performance Metrics */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{deliveryRate.toFixed(1)}%</div>
                        <div className="text-sm text-gray-600">Delivery Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{openRate.toFixed(1)}%</div>
                        <div className="text-sm text-gray-600">Open Rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{replyRate.toFixed(1)}%</div>
                        <div className="text-sm text-gray-600">Reply Rate</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* History Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card-elevated p-6 text-center">
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {campaignHistory.reduce((sum, c) => sum + c.stats.total, 0).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Total Recruiters Reached</div>
              </div>
              
              <div className="card-elevated p-6 text-center">
                <div className="w-16 h-16 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-emerald-600" />
                </div>
                <div className="text-3xl font-bold text-emerald-600 mb-2">
                  {Math.round(campaignHistory.reduce((sum, c) => {
                    const rate = c.stats.delivered > 0 ? (c.stats.opened / c.stats.delivered) * 100 : 0;
                    return sum + rate;
                  }, 0) / campaignHistory.length)}%
                </div>
                <div className="text-sm text-gray-600">Average Open Rate</div>
              </div>
              
              <div className="card-elevated p-6 text-center">
                <div className="w-16 h-16 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {campaignHistory.reduce((sum, c) => sum + c.stats.replied, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Replies Received</div>
              </div>
            </div>
          </div>
        ) : (
          /* New Campaign Tab (existing content) */
          <div className="space-y-6">
        {/* Progress Steps */}
        <div className="card-elevated p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  index <= currentStepIndex
                    ? 'bg-primary-600 border-primary-600 text-white'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {index < currentStepIndex ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="font-semibold">{index + 1}</span>
                  )}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${
                    index <= currentStepIndex ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {stepTitles[step as keyof typeof stepTitles]}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    index < currentStepIndex ? 'bg-primary-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 'target' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <USMap
                selectedStates={selection.states}
                onStateClick={handleStateClick}
                stateData={stateData}
              />
            </div>
            <div className="space-y-6">
              <SmartFilters
                filters={filters}
                onFiltersChange={setFilters}
              />
              <div className="bg-white border border-gray-200 p-6">
                {audienceSize > 0 && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{audienceSize.toLocaleString()}</div>
                      <div className="text-sm text-blue-800">Recruiters Found</div>
                      <div className="text-xs text-gray-600 mt-1">Use the action strip below to continue</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {currentStep === 'compose' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ResumeUploader
                selectedFile={selectedFile}
                onFileSelect={setSelectedFile}
              />
              <ChannelToggles
                channels={channels}
                onChannelsChange={setChannels}
              />
            </div>
            
            <TemplateEditor
              templates={templates}
              onTemplatesChange={setTemplates}
            />
            
            <ThrottleSettings
              throttle={throttle}
              compliance={compliance}
              onThrottleChange={setThrottle}
              onComplianceChange={setCompliance}
            />
          </div>
        )}

        {currentStep === 'review' && (
          <div className="space-y-6">
            <ReviewCard
              selection={selection}
              filters={filters}
              templates={templates}
              channels={channels}
              throttle={throttle}
              compliance={compliance}
              audienceSize={audienceSize}
              dedupeCount={dedupeCount}
              suppressedCount={suppressedCount}
              cityNames={cityNames}
            />
          </div>
        )}

        {currentStep === 'run' && activeCampaign && (
          <div className="space-y-6">
            {/* Campaign Stats */}
            {campaignStats && (
              <RunStats 
                stats={campaignStats} 
                isLive={activeCampaign.status === 'running'} 
              />
            )}

            {/* Activity Feed */}
            <RunActivityTable
              activities={campaignActivity}
              isLoading={false}
              onLoadMore={() => {
                // Load more activities
                console.log('Load more activities');
              }}
              hasMore={campaignActivity.length >= 50}
            />

            {/* Additional campaign management options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="card p-4">
                <h3 className="font-medium text-gray-900 mb-2">Campaign Info</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Campaign ID:</span>
                    <span className="font-mono text-gray-900">{activeCampaign.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-medium ${
                      activeCampaign.status === 'running' ? 'text-green-600' :
                      activeCampaign.status === 'paused' ? 'text-orange-600' :
                      'text-gray-600'
                    }`}>
                      {activeCampaign.status.charAt(0).toUpperCase() + activeCampaign.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created:</span>
                    <span className="text-gray-900">{new Date(activeCampaign.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="card p-4">
                <h3 className="font-medium text-gray-900 mb-2">Quick Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Targets:</span>
                    <span className="font-medium text-gray-900">{campaignStats?.total.toLocaleString() || '0'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sent:</span>
                    <span className="font-medium text-blue-600">{campaignStats?.sent.toLocaleString() || '0'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Opened:</span>
                    <span className="font-medium text-green-600">{campaignStats?.opened.toLocaleString() || '0'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
        )}
      </div>
    </div>
  );
};

export default SmartPushPage;