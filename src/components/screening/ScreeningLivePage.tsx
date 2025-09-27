import React, { useState, useEffect } from 'react';
import { ArrowLeft, Download, Share, FileText, BarChart3, Eye } from 'lucide-react';
import { getScreening } from '../../lib/api';
import { Screening } from '../../types/screening';
import CandidateStatusList from './CandidateStatusList';
import CodingRunner from './CodingRunner';
import TestReportsModal from './TestReportsModal';
import Swal from 'sweetalert2';

interface ScreeningLivePageProps {
  screeningId: string;
  onBack: () => void;
}

const ScreeningLivePage: React.FC<ScreeningLivePageProps> = ({ 
  screeningId, 
  onBack 
}) => {
  const [screening, setScreening] = useState<Screening | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [selectedCandidateForReport, setSelectedCandidateForReport] = useState<string | null>(null);

  useEffect(() => {
    loadScreening();
  }, [screeningId]);

  const loadScreening = async () => {
    try {
      const data = await getScreening(screeningId);
      setScreening(data);
    } catch (error) {
      console.error('Failed to load screening:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportPDF = () => {
    Swal.fire({
      title: '📄 PDF Exported!',
      text: 'Your assessment report has been exported as PDF successfully.',
      icon: 'success',
      confirmButtonText: 'Great!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  const handleExportCSV = () => {
    Swal.fire({
      title: '📊 CSV Exported!',
      text: 'Your assessment data has been exported as CSV successfully.',
      icon: 'success',
      confirmButtonText: 'Awesome!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    Swal.fire({
      title: '🔗 Link Copied!',
      text: 'Assessment link has been copied to your clipboard.',
      icon: 'success',
      confirmButtonText: 'Great!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  const handleViewCandidate = (candidateId: string) => {
    setSelectedCandidate(candidateId);
  };

  const handleViewReport = (candidateId: string) => {
    setSelectedCandidateForReport(candidateId);
    setShowReportsModal(true);
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (!screening) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Assessment Not Found</h2>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{screening.title}</h1>
            <p className="text-gray-600">{screening.clientName} • Live Assessment</p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center"
          >
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </button>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center"
          >
            <FileText className="w-4 h-4 mr-2" />
            Export CSV
          </button>
          <button
            onClick={() => setShowReportsModal(true)}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Reports
          </button>
          <button
            onClick={handleShareLink}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
          >
            <Share className="w-4 h-4 mr-2" />
            Share Link
          </button>
        </div>
      </div>

      {/* Assessment Status */}
      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Assessment Status</h2>
            <p className="text-gray-600">Due: {new Date(screening.dueDate).toLocaleDateString()}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {screening.candidates.filter((_, i) => i % 3 === 0).length}
              </div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {screening.candidates.filter((_, i) => i % 3 === 1).length}
              </div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {screening.candidates.filter((_, i) => i % 3 === 2).length}
              </div>
              <div className="text-sm text-gray-600">Not Started</div>
            </div>
          </div>
        </div>
      </div>

      {/* Test Reports Modal */}
      <TestReportsModal
        isOpen={showReportsModal}
        onClose={() => setShowReportsModal(false)}
        screeningTitle={screening?.title || 'Assessment'}
        screeningId={screeningId}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Candidate List */}
        <div className="lg:col-span-2">
          <CandidateStatusList
            candidates={[
              {
                id: '1',
                name: 'Sarah Johnson',
                email: 'sarah.johnson@email.com',
                avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
                title: 'Senior Frontend Developer',
                experience: '8 years',
                location: 'San Francisco, CA',
                status: 'completed',
                completedAt: '2024-01-22T10:30:00Z'
              },
              {
                id: '2',
                name: 'Michael Chen',
                email: 'michael.chen@email.com',
                avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
                title: 'Full Stack Developer',
                experience: '6 years',
                location: 'Seattle, WA',
                status: 'in-progress',
                startedAt: '2024-01-22T09:15:00Z'
              },
              {
                id: '3',
                name: 'Emily Rodriguez',
                email: 'emily.rodriguez@email.com',
                avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
                title: 'React Developer',
                experience: '4 years',
                location: 'Austin, TX',
                status: 'not-started',
                invitedAt: '2024-01-20T14:00:00Z'
              }
            ]}
            onViewCandidate={handleViewCandidate}
            onViewReport={handleViewReport}
          />
        </div>

        {/* Analytics Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border p-6">
            <div className="flex items-center space-x-2 mb-4">
              <BarChart3 className="w-5 h-5 text-primary-600" />
              <h3 className="font-semibold text-gray-900">Live Analytics</h3>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-lg font-bold text-blue-600">85%</div>
                <div className="text-sm text-blue-800">Average Score</div>
              </div>
              
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-lg font-bold text-green-600">28 min</div>
                <div className="text-sm text-green-800">Avg Completion Time</div>
              </div>
              
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="text-lg font-bold text-purple-600">92%</div>
                <div className="text-sm text-purple-800">Completion Rate</div>
              </div>
            </div>
          </div>

          {/* Coding Runner Demo */}
          <CodingRunner
            language="javascript"
            template="function flattenArray(arr) {\n  // Your code here\n  return arr.flat(Infinity);\n}"
            testCases={[
              { input: '[1, [2, 3], [4, [5, 6]]]', expectedOutput: '[1, 2, 3, 4, 5, 6]', description: 'Nested array' },
              { input: '[1, 2, 3]', expectedOutput: '[1, 2, 3]', description: 'Flat array' }
            ]}
            onCodeChange={(code) => console.log('Code changed:', code)}
          />
        </div>
      </div>
    </div>
  );
};

export default ScreeningLivePage;