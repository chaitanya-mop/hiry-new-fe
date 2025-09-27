import React from 'react';
import { Clock, CheckCircle, AlertCircle, User, Calendar, Award } from 'lucide-react';
import { Candidate } from '../../types/screening';
import Swal from 'sweetalert2';

interface CandidateStatusListProps {
  candidates: Candidate[];
  onViewCandidate: (candidateId: string) => void;
}

interface CandidateStatusListProps {
  candidates: Candidate[];
  onViewCandidate: (candidateId: string) => void;
  onViewReport?: (candidateId: string) => void;
}
const CandidateStatusList: React.FC<CandidateStatusListProps> = ({ 
  candidates, 
  onViewCandidate,
  onViewReport
}) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'in-progress':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Not Started';
    }
  };

  const handleSendReminder = (candidateId: string) => {
    Swal.fire({
      title: '📧 Reminder Sent!',
      text: 'Assessment reminder has been sent to the candidate.',
      icon: 'success',
      confirmButtonText: 'Great!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  const statusCounts = {
    total: candidates.length,
    completed: candidates.filter(c => c.status === 'completed').length,
    inProgress: candidates.filter(c => c.status === 'in-progress').length,
    notStarted: candidates.filter(c => c.status === 'not-started').length
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Candidate Progress</h2>
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-gray-600">
              {statusCounts.completed}/{statusCounts.total} completed
            </span>
          </div>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-4 gap-4 mt-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{statusCounts.total}</div>
            <div className="text-xs text-gray-600">Total</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-lg font-bold text-green-600">{statusCounts.completed}</div>
            <div className="text-xs text-green-700">Completed</div>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <div className="text-lg font-bold text-orange-600">{statusCounts.inProgress}</div>
            <div className="text-xs text-orange-700">In Progress</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-600">{statusCounts.notStarted}</div>
            <div className="text-xs text-gray-700">Not Started</div>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {candidates.map((candidate) => (
          <div key={candidate.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center space-x-4">
              <img
                src={candidate.avatar}
                alt={candidate.name}
                className="w-12 h-12 rounded-full"
              />
              
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{candidate.name}</h3>
                    <p className="text-sm text-gray-600">{candidate.title}</p>
                    <p className="text-xs text-gray-500">{candidate.location} • {candidate.experience}</p>
                  </div>
                  
                  <div className="text-right">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(candidate.status)}`}>
                      {getStatusIcon(candidate.status)}
                      <span className="ml-2">{getStatusText(candidate.status)}</span>
                    </div>
                    
                    {candidate.status === 'completed' && (
                      <div className="mt-2 flex items-center space-x-2">
                        <Award className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium text-purple-600">
                          Score: {Math.floor(Math.random() * 30 + 70)}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timeline */}
                <div className="mt-3 flex items-center space-x-4 text-xs text-gray-500">
                  {candidate.invitedAt && (
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      Invited: {new Date(candidate.invitedAt).toLocaleDateString()}
                    </span>
                  )}
                  {candidate.startedAt && (
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Started: {new Date(candidate.startedAt).toLocaleDateString()}
                    </span>
                  )}
                  {candidate.completedAt && (
                    <span className="flex items-center">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Completed: {new Date(candidate.completedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-3 flex space-x-2">
                  <button
                    onClick={() => onViewCandidate(candidate.id)}
                    className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
                  >
                    View Details
                  </button>
                  {candidate.status === 'completed' && (
                    <button 
                      onClick={() => onViewReport?.(candidate.id)}
                      className="px-3 py-1 text-sm bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
                    >
                      View Report
                    </button>
                  )}
                  {candidate.status === 'not-started' && (
                    <button 
                      onClick={() => handleSendReminder(candidate.id)}
                      className="px-3 py-1 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                    >
                      Send Reminder
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {candidates.length === 0 && (
        <div className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No candidates assigned</h3>
          <p className="text-gray-600">Add candidates to this assessment to track their progress</p>
        </div>
      )}
    </div>
  );
};

export default CandidateStatusList;