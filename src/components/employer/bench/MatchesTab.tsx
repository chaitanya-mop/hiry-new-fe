import React, { useState, useEffect } from 'react';
import { Target, ExternalLink, Send, Calendar, MapPin, Award, TrendingUp, User, Briefcase, Clock, Eye, Filter } from 'lucide-react';
import { listBenchCandidates, getMatchesForCandidate } from '../../../lib/bench';
import { BenchCandidate, JobLead, Match } from '../../../types/bench';
import SubmissionModal from './SubmissionModal';

interface MatchesTabProps {
  selectedCandidateId: string | null;
  onCandidateSelect: (candidateId: string) => void;
}

const MatchesTab: React.FC<MatchesTabProps> = ({ selectedCandidateId, onCandidateSelect }) => {
  const [candidates, setCandidates] = useState<BenchCandidate[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [jobs, setJobs] = useState<JobLead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [selectedJobForSubmission, setSelectedJobForSubmission] = useState<JobLead | null>(null);
  const [selectedJobDetails, setSelectedJobDetails] = useState<JobLead | null>(null);

  useEffect(() => {
    loadCandidates();
  }, []);

  useEffect(() => {
    if (selectedCandidateId) {
      loadMatches();
    }
  }, [selectedCandidateId]);

  const loadCandidates = async () => {
    try {
      const data = await listBenchCandidates();
      setCandidates(data);
      
      // Auto-select last candidate if none selected
      if (!selectedCandidateId && data.length > 0) {
        const lastCandidateId = localStorage.getItem('bench.lastCandidateId');
        const candidateToSelect = lastCandidateId && data.find(c => c.id === lastCandidateId) 
          ? lastCandidateId 
          : data[0].id;
        onCandidateSelect(candidateToSelect);
      }
    } catch (error) {
      console.error('Failed to load candidates:', error);
    }
  };

  const loadMatches = async () => {
    if (!selectedCandidateId) return;
    
    setIsLoading(true);
    try {
      const data = await getMatchesForCandidate(selectedCandidateId);
      setMatches(data.matches);
      setJobs(data.jobs);
      
      // Fire custom event
      window.dispatchEvent(new CustomEvent('bench_match_refresh', { 
        detail: { candidateId: selectedCandidateId, matchCount: data.matches.length } 
      }));
    } catch (error) {
      console.error('Failed to load matches:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (job: JobLead) => {
    setSelectedJobForSubmission(job);
    setShowSubmissionModal(true);
  };

  const handleViewJobDetails = (job: JobLead) => {
    setSelectedJobDetails(job);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 80) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (score >= 70) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getSourceColor = (source: string) => {
    return source === 'scraper' 
      ? 'text-blue-600 bg-blue-50' 
      : 'text-purple-600 bg-purple-50';
  };

  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId);

  return (
    <div className="space-y-6">
      {/* Candidate Picker */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="heading-md">Select Candidate</h2>
          <div className="text-sm text-gray-600">
            {candidates.length} candidates on bench
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {candidates.map((candidate) => (
            <button
              key={candidate.id}
              onClick={() => onCandidateSelect(candidate.id)}
              className={`p-4 border-2 rounded-lg text-left transition-all hover:shadow-md ${
                selectedCandidateId === candidate.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              aria-label={`Select ${candidate.name} to view matches`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">{candidate.name}</h3>
                  <p className="text-sm text-gray-600 truncate">
                    {candidate.experienceYears} years • {candidate.availability}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {candidate.primarySkills.slice(0, 2).map((skill, index) => (
                      <span key={index} className="skill-tag skill-tag-secondary text-xs">
                        {skill}
                      </span>
                    ))}
                    {candidate.primarySkills.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{candidate.primarySkills.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Job Matches */}
      {selectedCandidate && (
        <div className="card-elevated">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="heading-md">Job Matches for {selectedCandidate.name}</h2>
                <p className="text-body">AI-powered job recommendations</p>
              </div>
              <button
                onClick={loadMatches}
                disabled={isLoading}
                className="btn-secondary flex items-center"
                aria-label="Refresh job matches"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                {isLoading ? 'Refreshing...' : 'Refresh Matches'}
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="p-6">
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="animate-pulse p-4 border border-gray-200 rounded-lg">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : jobs.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {jobs.map((job) => {
                const match = matches.find(m => m.jobId === job.id);
                const score = match?.score || 0;
                
                return (
                  <div key={job.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                              <span className={`badge border ${getScoreColor(score)}`}>
                                <Target className="w-3 h-3 mr-1" />
                                {score}% match
                              </span>
                              <span className={`badge ${getSourceColor(job.source)}`}>
                                {job.source}
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                              {job.company && (
                                <span className="flex items-center">
                                  <Briefcase className="w-4 h-4 mr-1" />
                                  {job.company}
                                </span>
                              )}
                              {job.vendor && (
                                <span className="text-purple-600 font-medium">via {job.vendor}</span>
                              )}
                              {job.location && (
                                <span className="flex items-center">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {job.location}
                                  {job.remote && <span className="ml-1 text-green-600">(Remote OK)</span>}
                                </span>
                              )}
                              {job.postedAt && (
                                <span className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  {new Date(job.postedAt).toLocaleDateString()}
                                </span>
                              )}
                            </div>

                            {job.rate && (
                              <div className="text-sm font-medium text-green-600 mb-2">
                                Rate: {job.rate}
                              </div>
                            )}

                            {job.descriptionSnippet && (
                              <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                                {job.descriptionSnippet}
                              </p>
                            )}

                            {/* Skills */}
                            <div className="flex flex-wrap gap-2 mb-3">
                              {job.skills.map((skill, index) => (
                                <span key={index} className="skill-tag skill-tag-secondary text-xs">
                                  {skill}
                                </span>
                              ))}
                            </div>

                            {/* Match Reasons */}
                            {match && match.reasons.length > 0 && (
                              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                                <div className="text-sm font-medium text-blue-900 mb-1">Why this matches:</div>
                                <div className="text-sm text-blue-800">
                                  {match.reasons.join(' • ')}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          {job.sourceUrl && (
                            <a
                              href={job.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary text-sm flex items-center"
                              aria-label={`View original job posting for ${job.title}`}
                            >
                              <ExternalLink className="w-4 h-4 mr-1" />
                              View JD
                            </a>
                          )}
                          <button
                            onClick={() => handleViewJobDetails(job)}
                            className="btn-secondary text-sm flex items-center"
                            aria-label={`View details for ${job.title}`}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Details
                          </button>
                          <button
                            onClick={() => handleSubmit(job)}
                            className="btn-primary text-sm flex items-center"
                            aria-label={`Submit ${selectedCandidate.name} for ${job.title}`}
                          >
                            <Send className="w-4 h-4 mr-1" />
                            Submit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Target className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="empty-state-title">No matches found</h3>
              <p className="empty-state-description">
                {selectedCandidate 
                  ? `No job matches found for ${selectedCandidate.name}. Try refreshing or check back later.`
                  : 'Select a candidate to view their job matches.'}
              </p>
              {selectedCandidate && (
                <button
                  onClick={loadMatches}
                  className="btn-primary"
                >
                  Refresh Matches
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Job Details Slide-over */}
      {selectedJobDetails && (
        <div className="modal-overlay">
          <div className="bg-white h-full w-full max-w-2xl shadow-xl flex flex-col ml-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Job Details</h2>
                <button
                  onClick={() => setSelectedJobDetails(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close job details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedJobDetails.title}</h3>
                  <div className="flex items-center space-x-4 text-gray-600 mb-4">
                    {selectedJobDetails.company && (
                      <span className="flex items-center">
                        <Briefcase className="w-4 h-4 mr-1" />
                        {selectedJobDetails.company}
                      </span>
                    )}
                    {selectedJobDetails.vendor && (
                      <span className="text-purple-600 font-medium">via {selectedJobDetails.vendor}</span>
                    )}
                    {selectedJobDetails.location && (
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {selectedJobDetails.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Rate</div>
                    <div className="font-medium text-gray-900">{selectedJobDetails.rate || 'Not specified'}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Min Experience</div>
                    <div className="font-medium text-gray-900">{selectedJobDetails.minExp || 0} years</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Remote</div>
                    <div className="font-medium text-gray-900">{selectedJobDetails.remote ? 'Yes' : 'No'}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Posted</div>
                    <div className="font-medium text-gray-900">
                      {selectedJobDetails.postedAt 
                        ? new Date(selectedJobDetails.postedAt).toLocaleDateString()
                        : 'Unknown'}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJobDetails.skills.map((skill, index) => (
                      <span key={index} className="skill-tag skill-tag-primary">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedJobDetails.descriptionSnippet && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedJobDetails.descriptionSnippet}
                    </p>
                  </div>
                )}

                {selectedJobDetails.sourceUrl && (
                  <div>
                    <a
                      href={selectedJobDetails.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Original Posting
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => {
                  setSelectedJobDetails(null);
                  handleSubmit(selectedJobDetails);
                }}
                className="w-full btn-primary flex items-center justify-center"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit {selectedCandidate?.name} for this Role
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submission Modal */}
      {showSubmissionModal && selectedJobForSubmission && selectedCandidate && (
        <SubmissionModal
          isOpen={showSubmissionModal}
          onClose={() => {
            setShowSubmissionModal(false);
            setSelectedJobForSubmission(null);
          }}
          candidate={selectedCandidate}
          job={selectedJobForSubmission}
          onSubmissionComplete={() => {
            setShowSubmissionModal(false);
            setSelectedJobForSubmission(null);
            // Optionally refresh data
          }}
        />
      )}
    </div>
  );
};

export default MatchesTab;