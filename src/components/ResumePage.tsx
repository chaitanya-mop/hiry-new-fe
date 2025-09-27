import React, { useState } from 'react';
import { Upload, Download, Eye, Edit, Trash2, Plus, FileText, Star, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const ResumePage: React.FC = () => {
  const { user } = useAuth();
  
  // Only job seekers can manage resumes
  if (user?.userType !== 'job-seeker') {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Resume Management</h2>
        <p className="text-gray-600">This feature is available for job seekers to manage their resumes.</p>
      </div>
    );
  }

  const [selectedResume, setSelectedResume] = useState<string | null>('1');

  const resumes = [
    {
      id: '1',
      name: 'Senior Product Designer Resume',
      lastModified: '2024-01-20',
      isDefault: true,
      applications: 12,
      views: 45,
      fileSize: '2.3 MB',
      format: 'PDF'
    },
    {
      id: '2',
      name: 'UX Research Focused Resume',
      lastModified: '2024-01-15',
      isDefault: false,
      applications: 8,
      views: 23,
      fileSize: '1.8 MB',
      format: 'PDF'
    },
    {
      id: '3',
      name: 'Frontend Developer Resume',
      lastModified: '2024-01-10',
      isDefault: false,
      applications: 5,
      views: 18,
      fileSize: '2.1 MB',
      format: 'PDF'
    }
  ];

  const resumeTemplates = [
    {
      id: '1',
      name: 'Professional',
      description: 'Clean and modern design perfect for corporate roles',
      preview: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop'
    },
    {
      id: '2',
      name: 'Creative',
      description: 'Eye-catching design for creative and design positions',
      preview: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop'
    },
    {
      id: '3',
      name: 'Minimal',
      description: 'Simple and elegant layout focusing on content',
      preview: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop'
    }
  ];

  const applicationHistory = [
    {
      id: '1',
      company: 'Google',
      position: 'Senior Product Designer',
      resumeUsed: 'Senior Product Designer Resume',
      appliedDate: '2024-01-18',
      status: 'Interview Scheduled'
    },
    {
      id: '2',
      company: 'Apple',
      position: 'UX Designer',
      resumeUsed: 'UX Research Focused Resume',
      appliedDate: '2024-01-15',
      status: 'Under Review'
    },
    {
      id: '3',
      company: 'Microsoft',
      position: 'Product Manager',
      resumeUsed: 'Senior Product Designer Resume',
      appliedDate: '2024-01-12',
      status: 'Applied'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Resume Manager</h1>
            <p className="text-gray-600 mt-1">Create, manage, and track your resumes</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium flex items-center">
              <Upload className="w-4 h-4 mr-2" />
              Upload Resume
            </button>
            <button className="px-4 py-2 bg-primary-600 text-white hover:bg-primary-700 transition-colors font-medium flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              Create New
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resume List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">My Resumes</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className={`p-6 hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedResume === resume.id ? 'bg-primary-50 border-r-4 border-r-primary-600' : ''
                  }`}
                  onClick={() => setSelectedResume(resume.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-16 bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-6 h-6 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-900">{resume.name}</h3>
                          {resume.isDefault && (
                            <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-primary-50 text-primary-600">
                              <Star className="w-3 h-3 mr-1 fill-current" />
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          Last modified: {new Date(resume.lastModified).toLocaleDateString()}
                        </p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <span>{resume.applications} applications</span>
                          <span>{resume.views} views</span>
                          <span>{resume.fileSize} • {resume.format}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resume Templates */}
          <div className="bg-white border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Resume Templates</h2>
              <p className="text-sm text-gray-600 mt-1">Choose from professional templates</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {resumeTemplates.map((template) => (
                  <div key={template.id} className="border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                    <img
                      src={template.preview}
                      alt={template.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <h4 className="font-medium text-gray-900">{template.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                      <button className="w-full mt-3 px-3 py-2 bg-primary-600 text-white hover:bg-primary-700 transition-colors text-sm font-medium">
                        Use Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Resume Analytics */}
          <div className="bg-white border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Resume Performance</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Views</span>
                <span className="font-semibold text-gray-900">86</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Applications Sent</span>
                <span className="font-semibold text-gray-900">25</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Response Rate</span>
                <span className="font-semibold text-green-600">32%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Interview Rate</span>
                <span className="font-semibold text-blue-600">20%</span>
              </div>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="bg-white border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Recent Applications</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {applicationHistory.slice(0, 3).map((application) => (
                <div key={application.id} className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 text-sm truncate">
                        {application.position}
                      </h4>
                      <p className="text-sm text-gray-600">{application.company}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Used: {application.resumeUsed}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500 flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(application.appliedDate).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-blue-600 font-medium">
                          {application.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-200">
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                View All
              </button>
            </div>
          </div>

          {/* Resume Tips */}
          <div className="bg-white border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Resume Tips</h3>
            <div className="space-y-3">
              <div className="text-sm">
                <h4 className="font-medium text-gray-900">Keep it concise</h4>
                <p className="text-gray-600">Aim for 1-2 pages maximum</p>
              </div>
              <div className="text-sm">
                <h4 className="font-medium text-gray-900">Use keywords</h4>
                <p className="text-gray-600">Include relevant industry terms</p>
              </div>
              <div className="text-sm">
                <h4 className="font-medium text-gray-900">Quantify achievements</h4>
                <p className="text-gray-600">Use numbers and percentages</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;