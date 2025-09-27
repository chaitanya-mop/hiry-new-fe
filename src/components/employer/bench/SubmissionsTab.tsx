import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, Edit, Clock, CheckCircle, AlertCircle, XCircle, User, Briefcase, Calendar, Mail, Filter, Award } from 'lucide-react';
import { listSubmissions, updateSubmissionStatus, listBenchCandidates } from '../../../lib/bench';
import { Submission, BenchCandidate } from '../../../types/bench';
import { listJobLeads } from '../../../lib/bench';
import { JobLead } from '../../../types/bench';
import Swal from 'sweetalert2';
import CustomSelect from '../../common/CustomSelect';

const SubmissionsTab: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [candidates, setCandidates] = useState<BenchCandidate[]>([]);
  const [jobs, setJobs] = useState<JobLead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [providerFilter, setProviderFilter] = useState<string>('');

  const statusOptions = ['Draft', 'Submitted', 'Client Review', 'Interview', 'Offer', 'Rejected'];
  const providerOptions = ['gmail', 'm365', 'manual'];

  const statusSelectOptions = [
    { value: '', label: 'All Statuses' },
    ...statusOptions.map(status => ({ value: status, label: status }))
  ];

  const providerSelectOptions = [
    { value: '', label: 'All Providers' },
    { value: 'gmail', label: 'Gmail' },
    { value: 'm365', label: 'Outlook' },
    { value: 'manual', label: 'Manual' }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [submissionsData, candidatesData, jobsData] = await Promise.all([
        listSubmissions(),
        listBenchCandidates(),
        listJobLeads()
      ]);
      
      setSubmissions(submissionsData);
      setCandidates(candidatesData);
      setJobs(jobsData);
    } catch (error) {
      console.error('Failed to load submissions data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCandidate = (candidateId: string) => {
    return candidates.find(c => c.id === candidateId);
  };

  const getJob = (jobId: string) => {
    return jobs.find(j => j.id === jobId);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Draft':
        return <Edit className="w-4 h-4" />;
      case 'Submitted':
        return <Clock className="w-4 h-4" />;
      case 'Client Review':
        return <AlertCircle className="w-4 h-4" />;
      case 'Interview':
        return <Calendar className="w-4 h-4" />;
      case 'Offer':
        return <CheckCircle className="w-4 h-4" />;
      case 'Rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft':
        return 'badge-neutral';
      case 'Submitted':
        return 'badge-info';
      case 'Client Review':
        return 'badge-warning';
      case 'Interview':
        return 'text-purple-600 bg-purple-50';
      case 'Offer':
        return 'badge-success';
      case 'Rejected':
        return 'badge-error';
      default:
        return 'badge-neutral';
    }
  };

  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case 'gmail':
        return '📧';
      case 'm365':
        return '📨';
      default:
        return '✉️';
    }
  };

  const handleStatusUpdate = async (submission: Submission, newStatus: Submission['status']) => {
    try {
      const updated = await updateSubmissionStatus(submission.id, newStatus);
      setSubmissions(prev => prev.map(s => s.id === updated.id ? updated : s));

      Swal.fire({
        title: '✅ Status Updated!',
        text: `Submission status changed to ${newStatus}.`,
        icon: 'success',
        confirmButtonColor: '#ed0055',
        timer: 3000,
        timerProgressBar: true
      });
    } catch (error) {
      console.error('Failed to update status:', error);
      Swal.fire({
        title: 'Error',
        text: 'Failed to update status. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ed0055'
      });
    }
  };

  const handleOpenThread = (submission: Submission) => {
    if (submission.emailThreadId) {
      const provider = submission.sentVia;
      const threadUrl = provider === 'gmail' 
        ? `https://mail.google.com/mail/u/0/#search/${submission.emailThreadId}`
        : `https://outlook.office.com/mail/search/id/${submission.emailThreadId}`;
      
      window.open(threadUrl, '_blank');
    } else {
      Swal.fire({
        title: 'No Thread Available',
        text: 'This submission does not have an associated email thread.',
        icon: 'info',
        confirmButtonColor: '#ed0055'
      });
    }
  };

  const filteredSubmissions = submissions.filter(submission => {
    const candidate = getCandidate(submission.candidateId);
    const job = getJob(submission.jobId);
    
    const matchesSearch = !searchTerm || 
      candidate?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job?.company?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = !statusFilter || submission.status === statusFilter;
    const matchesProvider = !providerFilter || submission.sentVia === providerFilter;
    
    return matchesSearch && matchesStatus && matchesProvider;
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search submissions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm"
              aria-label="Search submissions"
            />
          </div>

          <div>
            <label className="form-label">Status</label>
            <CustomSelect
              options={statusSelectOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              aria-label="Filter by status"
            />
          </div>

          <div>
            <label className="form-label">Sent Via</label>
            <CustomSelect
              options={providerSelectOptions}
              value={providerFilter}
              onChange={setProviderFilter}
              aria-label="Filter by email provider"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={loadData}
              className="btn-secondary w-full flex items-center justify-center"
              aria-label="Refresh submissions"
            >
              <Filter className="w-4 h-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="card-elevated">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="heading-md">Submissions</h2>
            <div className="text-sm text-gray-600">
              {filteredSubmissions.length} of {submissions.length} submissions
            </div>
          </div>
        </div>

        {filteredSubmissions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Candidate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Job
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sent Via
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Updated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSubmissions.map((submission) => {
                  const candidate = getCandidate(submission.candidateId);
                  const job = getJob(submission.jobId);
                  
                  return (
                    <tr key={submission.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{candidate?.name || 'Unknown'}</div>
                            <div className="text-sm text-gray-600">{candidate?.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{job?.title || 'Unknown'}</div>
                          <div className="text-sm text-gray-600">{job?.company || 'Company'}</div>
                          {submission.rateConfirmed && (
                            <div className="text-sm text-green-600 font-medium">
                              Rate: {submission.rateConfirmed}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={submission.status}
                          onChange={(e) => handleStatusUpdate(submission, e.target.value as Submission['status'])}
                          className={`badge ${getStatusColor(submission.status)} border-0 cursor-pointer hover:opacity-80 transition-opacity`}
                          aria-label={`Update status for ${candidate?.name} submission`}
                        >
                          {statusOptions.map(status => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{getProviderIcon(submission.sentVia)}</span>
                          <span className="text-sm text-gray-600 capitalize">
                            {submission.sentVia === 'm365' ? 'Outlook' : submission.sentVia}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600">
                          {new Date(submission.updatedAt).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(submission.updatedAt).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          {submission.emailThreadId ? (
                            <button
                              onClick={() => handleOpenThread(submission)}
                              className="btn-secondary text-sm flex items-center"
                              aria-label={`Open email thread for ${candidate?.name}`}
                            >
                              <Mail className="w-4 h-4 mr-1" />
                              Open Thread
                            </button>
                          ) : (
                            <button
                              className="btn-secondary text-sm flex items-center"
                              disabled
                              aria-label="No email thread available"
                            >
                              <Mail className="w-4 h-4 mr-1" />
                              No Thread
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Mail className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="empty-state-title">No submissions found</h3>
            <p className="empty-state-description">
              {submissions.length === 0 
                ? 'Start submitting candidates to see your submission history here.'
                : 'Try adjusting your search criteria or filters.'}
            </p>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="metric-card text-center">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Mail className="w-6 h-6 text-blue-600" />
          </div>
          <div className="metric-value">{submissions.length}</div>
          <div className="metric-label">Total Submissions</div>
        </div>
        
        <div className="metric-card text-center">
          <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div className="metric-value">
            {submissions.filter(s => s.status === 'Interview' || s.status === 'Offer').length}
          </div>
          <div className="metric-label">Active Opportunities</div>
        </div>
        
        <div className="metric-card text-center">
          <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Calendar className="w-6 h-6 text-purple-600" />
          </div>
          <div className="metric-value">
            {submissions.filter(s => s.status === 'Interview').length}
          </div>
          <div className="metric-label">Interviews</div>
        </div>
        
        <div className="metric-card text-center">
          <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="metric-value">
            {submissions.filter(s => s.status === 'Offer').length}
          </div>
          <div className="metric-label">Offers</div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionsTab;