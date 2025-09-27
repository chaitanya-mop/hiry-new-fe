import React, { useState } from 'react';
import { X, Mail, Calendar, Clock, Send, Users, Copy, CheckCircle } from 'lucide-react';
import { Candidate } from '../../types/screening';

interface CandidateInviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidates: Candidate[];
  screeningTitle: string;
  dueDate: string;
  duration: number;
  onSendInvites: (candidateIds: string[], customMessage?: string) => void;
}

const CandidateInviteModal: React.FC<CandidateInviteModalProps> = ({
  isOpen,
  onClose,
  candidates,
  screeningTitle,
  dueDate,
  duration,
  onSendInvites
}) => {
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const [customMessage, setCustomMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const defaultMessage = `Hi there!

You've been invited to complete the "${screeningTitle}" skill assessment.

Assessment Details:
• Duration: ${duration} minutes
• Due Date: ${new Date(dueDate).toLocaleDateString()}
• Format: Interactive skill-based questions

Please complete the assessment by the due date. You'll receive detailed feedback upon completion.

Best regards,
The Hiring Team`;

  const handleCandidateToggle = (candidateId: string) => {
    setSelectedCandidates(prev => 
      prev.includes(candidateId)
        ? prev.filter(id => id !== candidateId)
        : [...prev, candidateId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCandidates.length === candidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(candidates.map(c => c.id));
    }
  };

  const handleSendInvites = async () => {
    if (selectedCandidates.length === 0) {
      alert('Please select at least one candidate');
      return;
    }

    setIsSending(true);
    try {
      await onSendInvites(selectedCandidates, customMessage || defaultMessage);
      onClose();
    } catch (error) {
      console.error('Failed to send invites:', error);
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(customMessage || defaultMessage);
    Swal.fire({
      title: '📋 Copied!',
      text: 'Message has been copied to your clipboard.',
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 2000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Invite Candidates</h2>
              <p className="text-gray-600 mt-1">Send assessment invitations to selected candidates</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex h-[600px]">
          {/* Candidate Selection */}
          <div className="w-1/2 p-6 border-r border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Select Candidates</h3>
              <button
                onClick={handleSelectAll}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                {selectedCandidates.length === candidates.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedCandidates.includes(candidate.id)
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleCandidateToggle(candidate.id)}
                >
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={selectedCandidates.includes(candidate.id)}
                      onChange={() => handleCandidateToggle(candidate.id)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <img
                      src={candidate.avatar}
                      alt={candidate.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{candidate.name}</h4>
                      <p className="text-sm text-gray-600">{candidate.title}</p>
                      <p className="text-xs text-gray-500">{candidate.email}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2 text-sm">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-blue-900 font-medium">
                  {selectedCandidates.length} candidate(s) selected
                </span>
              </div>
            </div>
          </div>

          {/* Message Customization */}
          <div className="w-1/2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Invitation Message</h3>
              <button
                onClick={handleCopyMessage}
                className="text-sm text-gray-600 hover:text-gray-800 flex items-center"
              >
                <Copy className="w-4 h-4 mr-1" />
                Copy
              </button>
            </div>

            <textarea
              value={customMessage || defaultMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              rows={12}
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              placeholder="Customize your invitation message..."
            />

            {/* Assessment Info */}
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Assessment Details</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>Due: {new Date(dueDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>Duration: {duration} minutes</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  <span>Candidates: {candidates.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Invitations will be sent via email with assessment links
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSendInvites}
                disabled={isSending || selectedCandidates.length === 0}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors font-medium flex items-center"
              >
                {isSending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Invitations ({selectedCandidates.length})
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateInviteModal;