import React from 'react';
import { ArrowLeft, Download, Share, Award, Calendar, CheckCircle } from 'lucide-react';

interface SkillCertificatePageProps {
  skill: string;
  onBack: () => void;
}

const SkillCertificatePage: React.FC<SkillCertificatePageProps> = ({ skill, onBack }) => {
  // Mock certificate data - in a real app, this would be fetched based on the skill
  const certificate = {
    skill: skill,
    score: 92,
    level: 'Expert',
    completedDate: '2024-01-20',
    certificateId: 'LNK-' + skill.toUpperCase().replace(/\s+/g, '') + '-2024-001',
    certificateId: 'HIRY-' + skill.toUpperCase().replace(/\s+/g, '') + '-2024-001',
    validUntil: '2025-01-20',
    issuer: 'LNK.AI Skills Platform',
    questions: 15,
    correctAnswers: 14,
    timeSpent: '28 minutes'
  };

  const handleDownload = () => {
    Swal.fire({
      title: '📄 Certificate Downloaded!',
      text: 'Your certificate has been downloaded successfully.',
      icon: 'success',
      confirmButtonText: 'Awesome!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  const handleShare = () => {
    Swal.fire({
      title: '🔗 Link Copied!',
      text: 'Certificate link has been copied to your clipboard.',
      icon: 'success',
      confirmButtonText: 'Great!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px'
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-primary-600 transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Skills
      </button>

      {/* Certificate */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-lg">
        {/* Certificate Header */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-white text-center">
          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Certificate of Achievement</h1>
          <p className="text-primary-100">Hiry AI Skills Assessment Platform</p>
        </div>

        {/* Certificate Body */}
        <div className="p-8">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-600 mb-4">This is to certify that</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Sarah Johnson</h2>
            <p className="text-lg text-gray-600 mb-2">has successfully completed the</p>
            <h3 className="text-2xl font-semibold text-primary-600 mb-6">{certificate.skill} Assessment</h3>
            
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">{certificate.score}%</div>
                <div className="text-sm text-gray-600">Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">{certificate.level}</div>
                <div className="text-sm text-gray-600">Level</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{certificate.correctAnswers}/{certificate.questions}</div>
                <div className="text-sm text-gray-600">Correct</div>
              </div>
            </div>
          </div>

          {/* Certificate Details */}
          <div className="border-t border-gray-200 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Assessment Details</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Certificate ID:</span>
                    <span className="text-gray-900 font-mono">{certificate.certificateId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Completed Date:</span>
                    <span className="text-gray-900">{new Date(certificate.completedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valid Until:</span>
                    <span className="text-gray-900">{new Date(certificate.validUntil).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time Spent:</span>
                    <span className="text-gray-900">{certificate.timeSpent}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Skills Validated</h4>
                <div className="space-y-2">
                  {[
                    'Advanced problem-solving abilities',
                    'Technical proficiency in ' + certificate.skill,
                    'Industry best practices knowledge',
                    'Practical application skills'
                  ].map((skill, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-gray-700">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Verification */}
          <div className="border-t border-gray-200 pt-8 mt-8">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                This certificate can be verified at: 
                <span className="font-mono text-primary-600 ml-1">
                  hiry.ai/verify/{certificate.certificateId}
                </span>
              </p>
              <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                <span>Issued on {new Date(certificate.completedDate).toLocaleDateString()}</span>
                <span>•</span>
                <span>by Hiry AI Skills Platform</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certificate Footer */}
        <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <p>Certificate #{certificate.certificateId}</p>
              <p>Digitally signed and verified</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleShare}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center"
              >
                <Share className="w-4 h-4 mr-2" />
                Share
              </button>
              <button
                onClick={handleDownload}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Actions */}
      <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">What's Next?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <Award className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Add to Profile</h4>
            <p className="text-sm text-gray-600">Showcase this achievement on your professional profile</p>
            <button className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium">
              Add Now
            </button>
          </div>
          
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <Share className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Share Achievement</h4>
            <p className="text-sm text-gray-600">Let your network know about your new skill certification</p>
            <button className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium">
              Share Now
            </button>
          </div>
          
          <div className="text-center p-4 border border-gray-200 rounded-lg">
            <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Find Jobs</h4>
            <p className="text-sm text-gray-600">Search for jobs that match your newly certified skills</p>
            <button className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium">
              Browse Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillCertificatePage;