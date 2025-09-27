import React, { useState } from 'react';
import { X, Download, Share, BarChart3, Award, Clock, Target, Users, TrendingUp, FileText, Eye, CheckCircle } from 'lucide-react';
import { LineChart, DonutChart, BarChart, ProgressRing } from '../charts/ChartComponents';
import Swal from 'sweetalert2';

interface TestReport {
  candidateId: string;
  candidateName: string;
  candidateAvatar: string;
  overallScore: number;
  skillScores: { skillName: string; score: number; level: string }[];
  completedAt: string;
  timeSpent: number;
  badge: 'Beginner' | 'Intermediate' | 'Expert';
  aiChecks: {
    originality: number;
    efficiencyTier: string;
    copyPasteRisk: number;
    structureScore: number;
  };
}

interface TestReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  screeningTitle: string;
  screeningId: string;
}

const TestReportsModal: React.FC<TestReportsModalProps> = ({
  isOpen,
  onClose,
  screeningTitle,
  screeningId
}) => {
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');

  // Mock test reports data
  const testReports: TestReport[] = [
    {
      candidateId: '1',
      candidateName: 'Sarah Johnson',
      candidateAvatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      overallScore: 87,
      skillScores: [
        { skillName: 'React', score: 92, level: 'Expert' },
        { skillName: 'JavaScript', score: 85, level: 'Advanced' },
        { skillName: 'Node.js', score: 78, level: 'Advanced' },
        { skillName: 'Express', score: 82, level: 'Advanced' }
      ],
      completedAt: '2024-01-22T10:30:00Z',
      timeSpent: 78,
      badge: 'Expert',
      aiChecks: {
        originality: 0.89,
        efficiencyTier: 'T2',
        copyPasteRisk: 0.15,
        structureScore: 0.84
      }
    },
    {
      candidateId: '2',
      candidateName: 'Michael Chen',
      candidateAvatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      overallScore: 74,
      skillScores: [
        { skillName: 'React', score: 78, level: 'Advanced' },
        { skillName: 'JavaScript', score: 82, level: 'Advanced' },
        { skillName: 'Node.js', score: 68, level: 'Intermediate' },
        { skillName: 'Express', score: 72, level: 'Intermediate' }
      ],
      completedAt: '2024-01-21T14:15:00Z',
      timeSpent: 85,
      badge: 'Intermediate',
      aiChecks: {
        originality: 0.76,
        efficiencyTier: 'T3',
        copyPasteRisk: 0.28,
        structureScore: 0.71
      }
    },
    {
      candidateId: '3',
      candidateName: 'Emily Rodriguez',
      candidateAvatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      overallScore: 91,
      skillScores: [
        { skillName: 'React', score: 95, level: 'Expert' },
        { skillName: 'JavaScript', score: 89, level: 'Expert' },
        { skillName: 'Node.js', score: 88, level: 'Advanced' },
        { skillName: 'Express', score: 92, level: 'Expert' }
      ],
      completedAt: '2024-01-20T16:45:00Z',
      timeSpent: 72,
      badge: 'Expert',
      aiChecks: {
        originality: 0.94,
        efficiencyTier: 'T1',
        copyPasteRisk: 0.08,
        structureScore: 0.91
      }
    }
  ];

  // Analytics data
  const scoreDistributionData = [
    { label: 'Expert (80-100)', value: 2, color: '#10b981' },
    { label: 'Advanced (60-79)', value: 1, color: '#3b82f6' },
    { label: 'Intermediate (40-59)', value: 0, color: '#f59e0b' },
    { label: 'Beginner (0-39)', value: 0, color: '#ef4444' }
  ];

  const skillPerformanceData = [
    { label: 'React', value: 88, color: '#61dafb' },
    { label: 'JavaScript', value: 85, color: '#f7df1e' },
    { label: 'Node.js', value: 78, color: '#339933' },
    { label: 'Express', value: 82, color: '#000000' }
  ];

  const completionTimelineData = [
    { label: 'Day 1', value: 1 },
    { label: 'Day 2', value: 2 },
    { label: 'Day 3', value: 3 },
    { label: 'Day 4', value: 3 },
    { label: 'Day 5', value: 3 }
  ];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Expert':
        return 'text-green-600 bg-green-50';
      case 'Intermediate':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-orange-600 bg-orange-50';
    }
  };

  const getEfficiencyColor = (tier: string) => {
    switch (tier) {
      case 'T1':
        return 'text-green-600 bg-green-50';
      case 'T2':
        return 'text-blue-600 bg-blue-50';
      case 'T3':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-red-600 bg-red-50';
    }
  };

  const selectedReport = selectedCandidate ? testReports.find(r => r.candidateId === selectedCandidate) : null;

  const handleExportPDF = () => {
    // Create a comprehensive PDF report
    const reportData = selectedReport || testReports[0];
    
    Swal.fire({
      title: '📄 Generating PDF Report...',
      html: `
        <div class="text-left">
          <p><strong>Candidate:</strong> ${reportData.candidateName}</p>
          <p><strong>Overall Score:</strong> ${reportData.overallScore}%</p>
          <p><strong>Badge Level:</strong> ${reportData.badge}</p>
          <p><strong>Time Spent:</strong> ${reportData.timeSpent} minutes</p>
          <p><strong>Completed:</strong> ${new Date(reportData.completedAt).toLocaleDateString()}</p>
        </div>
      `,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Download PDF',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ed0055',
      background: '#ffffff',
      borderRadius: '16px'
    }).then((result) => {
      if (result.isConfirmed) {
        // Simulate PDF generation
        setTimeout(() => {
          Swal.fire({
            title: '✅ PDF Downloaded!',
            text: 'Your detailed assessment report has been downloaded successfully.',
            icon: 'success',
            confirmButtonText: 'Great!',
            confirmButtonColor: '#ed0055',
            timer: 3000,
            timerProgressBar: true,
            background: '#ffffff',
            borderRadius: '16px'
          });
        }, 1500);
      }
    });
  };

  const handleExportCSV = () => {
    // Generate CSV data
    const csvData = testReports.map(report => ({
      'Candidate Name': report.candidateName,
      'Overall Score': `${report.overallScore}%`,
      'Badge': report.badge,
      'Time Spent': `${report.timeSpent} minutes`,
      'Completed Date': new Date(report.completedAt).toLocaleDateString(),
      'Skills': report.skillScores.map(s => `${s.skillName}: ${s.score}%`).join('; ')
    }));

    Swal.fire({
      title: '📊 Export Assessment Data',
      html: `
        <div class="text-left">
          <p>Export data for <strong>${testReports.length} candidates</strong></p>
          <p>Includes: Scores, completion times, skill breakdowns</p>
        </div>
      `,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Export CSV',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ed0055',
      background: '#ffffff',
      borderRadius: '16px'
    }).then((result) => {
      if (result.isConfirmed) {
        // Simulate CSV download
        setTimeout(() => {
          Swal.fire({
            title: '✅ CSV Downloaded!',
            text: 'Your assessment data has been exported successfully.',
            icon: 'success',
            confirmButtonText: 'Awesome!',
            confirmButtonColor: '#ed0055',
            timer: 3000,
            timerProgressBar: true,
            background: '#ffffff',
            borderRadius: '16px'
          });
        }, 1000);
      }
    });
  };

  const handleShareReport = () => {
    navigator.clipboard.writeText(`${window.location.origin}/reports/${screeningId}`);
    Swal.fire({
      title: '🔗 Link Copied!',
      text: 'Report sharing link has been copied to your clipboard.',
      icon: 'success',
      confirmButtonText: 'Perfect!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden shadow-xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Test Reports</h2>
              <p className="text-gray-600 mt-1">{screeningTitle}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleExportPDF}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </button>
              <button
                onClick={handleExportCSV}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
              >
                <FileText className="w-4 h-4 mr-2" />
                Export CSV
              </button>
              <button
                onClick={handleShareReport}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <Share className="w-4 h-4 mr-2" />
                Share
              </button>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex h-[calc(95vh-120px)]">
          {/* Candidate List */}
          <div className="w-1/3 border-r border-gray-200 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Candidates</h3>
              <button
                onClick={() => setViewMode(viewMode === 'overview' ? 'detailed' : 'overview')}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                {viewMode === 'overview' ? 'Detailed View' : 'Overview'}
              </button>
            </div>

            <div className="space-y-3">
              {testReports.map((report) => (
                <div
                  key={report.candidateId}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedCandidate === report.candidateId
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedCandidate(report.candidateId)}
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={report.candidateAvatar}
                      alt={report.candidateName}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{report.candidateName}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-lg font-bold text-primary-600">{report.overallScore}%</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(report.badge)}`}>
                          {report.badge}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Completed {new Date(report.completedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Overall Analytics */}
            <div className="mt-6 space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Score Distribution</h4>
                <DonutChart data={scoreDistributionData} size={120} />
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Completion Timeline</h4>
                <LineChart data={completionTimelineData} color="#10b981" height={100} />
              </div>
            </div>
          </div>

          {/* Report Details */}
          <div className="flex-1 p-6 overflow-y-auto">
            {selectedReport ? (
              <div className="space-y-6">
                {/* Candidate Header */}
                <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-6">
                  <div className="flex items-center space-x-4">
                    <img
                      src={selectedReport.candidateAvatar}
                      alt={selectedReport.candidateName}
                      className="w-16 h-16 rounded-full"
                    />
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900">{selectedReport.candidateName}</h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-3xl font-bold text-primary-600">{selectedReport.overallScore}%</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(selectedReport.badge)}`}>
                          <Award className="w-4 h-4 mr-1 inline" />
                          {selectedReport.badge}
                        </span>
                        <span className="text-sm text-gray-600">
                          <Clock className="w-4 h-4 mr-1 inline" />
                          {selectedReport.timeSpent} minutes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skill Breakdown */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    Skill Performance
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <BarChart data={selectedReport.skillScores.map(s => ({ 
                        label: s.skillName, 
                        value: s.score, 
                        color: s.score >= 80 ? '#10b981' : s.score >= 60 ? '#3b82f6' : '#f59e0b' 
                      }))} height={200} />
                    </div>
                    <div className="space-y-3">
                      {selectedReport.skillScores.map((skill, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <span className="font-medium text-gray-900">{skill.skillName}</span>
                            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                              skill.level === 'Expert' ? 'bg-green-50 text-green-600' :
                              skill.level === 'Advanced' ? 'bg-blue-50 text-blue-600' :
                              'bg-orange-50 text-orange-600'
                            }`}>
                              {skill.level}
                            </span>
                          </div>
                          <span className="text-lg font-bold text-gray-900">{skill.score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Analysis */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    AI Code Analysis
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {(selectedReport.aiChecks.originality * 100).toFixed(0)}%
                      </div>
                      <div className="text-sm text-blue-800">Originality</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className={`text-2xl font-bold px-2 py-1 rounded ${getEfficiencyColor(selectedReport.aiChecks.efficiencyTier)}`}>
                        {selectedReport.aiChecks.efficiencyTier}
                      </div>
                      <div className="text-sm text-green-800">Efficiency</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        {(selectedReport.aiChecks.copyPasteRisk * 100).toFixed(0)}%
                      </div>
                      <div className="text-sm text-orange-800">Copy Risk</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {(selectedReport.aiChecks.structureScore * 100).toFixed(0)}%
                      </div>
                      <div className="text-sm text-purple-800">Structure</div>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                    <ProgressRing percentage={selectedReport.overallScore} size={100} color="#ed0055" />
                    <h5 className="font-medium text-gray-900 mt-3">Overall Score</h5>
                  </div>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{selectedReport.timeSpent}</div>
                    <h5 className="font-medium text-gray-900">Minutes Spent</h5>
                    <p className="text-sm text-gray-600">out of 90 allocated</p>
                  </div>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {selectedReport.skillScores.filter(s => s.score >= 80).length}
                    </div>
                    <h5 className="font-medium text-gray-900">Skills Mastered</h5>
                    <p className="text-sm text-gray-600">score ≥ 80%</p>
                  </div>
                </div>

                {/* Detailed Breakdown */}
                {viewMode === 'detailed' && (
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Detailed Analysis</h4>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Strengths</h5>
                          <ul className="space-y-1 text-sm text-gray-700">
                            {selectedReport.skillScores
                              .filter(s => s.score >= 80)
                              .map((skill, index) => (
                                <li key={index} className="flex items-center">
                                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                                  {skill.skillName} ({skill.score}%)
                                </li>
                              ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Areas for Improvement</h5>
                          <ul className="space-y-1 text-sm text-gray-700">
                            {selectedReport.skillScores
                              .filter(s => s.score < 80)
                              .map((skill, index) => (
                                <li key={index} className="flex items-center">
                                  <Target className="w-4 h-4 text-orange-600 mr-2" />
                                  {skill.skillName} ({skill.score}%)
                                </li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Overview Analytics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Score Distribution</h4>
                    <DonutChart data={scoreDistributionData} size={140} />
                  </div>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Skill Performance</h4>
                    <BarChart data={skillPerformanceData} height={180} />
                  </div>
                  
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Completion Timeline</h4>
                    <LineChart data={completionTimelineData} color="#10b981" height={180} />
                  </div>
                </div>

                {/* Summary Table */}
                <div className="bg-white rounded-lg border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <h4 className="font-semibold text-gray-900">Assessment Summary</h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Candidate</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Overall Score</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Badge</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time Spent</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Completed</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {testReports.map((report) => (
                          <tr key={report.candidateId} className="hover:bg-gray-50">
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-3">
                                <img
                                  src={report.candidateAvatar}
                                  alt={report.candidateName}
                                  className="w-8 h-8 rounded-full"
                                />
                                <span className="font-medium text-gray-900">{report.candidateName}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-lg font-bold text-primary-600">{report.overallScore}%</span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(report.badge)}`}>
                                {report.badge}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-sm text-gray-900">{report.timeSpent} min</span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-sm text-gray-600">
                                {new Date(report.completedAt).toLocaleDateString()}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <button
                                onClick={() => setSelectedCandidate(report.candidateId)}
                                className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestReportsModal;