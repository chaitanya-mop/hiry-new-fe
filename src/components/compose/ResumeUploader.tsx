import React, { useState } from 'react';
import { Upload, FileText, User, X, CheckCircle } from 'lucide-react';
import { uploadResume } from '@/lib/smartPushApi';

interface ResumeUploaderProps {
  selectedFile: { fileId: string; filename: string } | null;
  onFileSelect: (file: { fileId: string; filename: string } | null) => void;
}

const ResumeUploader: React.FC<ResumeUploaderProps> = ({ selectedFile, onFileSelect }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (!file.type.includes('pdf') && !file.type.includes('doc')) {
      alert('Please upload a PDF or DOC file');
      return;
    }

    setIsUploading(true);
    try {
      const result = await uploadResume(file);
      onFileSelect(result);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleImportFromProfile = () => {
    // Mock import from profile
    onFileSelect({
      fileId: 'profile_resume_001',
      filename: 'Sarah_Johnson_Resume.pdf'
    });
  };

  return (
    <div className="bg-white border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Attachment</h3>

      {selectedFile ? (
        <div className="border border-green-200 bg-green-50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-medium text-green-900">{selectedFile.filename}</p>
                <p className="text-sm text-green-700">File ID: {selectedFile.fileId}</p>
              </div>
            </div>
            <button
              onClick={() => onFileSelect(null)}
              className="p-1 text-green-600 hover:text-green-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Upload Area */}
          <div
            className={`border-2 border-dashed p-8 text-center transition-colors ${
              dragActive
                ? 'border-primary-600 bg-primary-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={() => setDragActive(true)}
            onDragLeave={() => setDragActive(false)}
          >
            {isUploading ? (
              <div className="space-y-3">
                <div className="animate-spin w-8 h-8 border-2 border-primary-600 border-t-transparent mx-auto"></div>
                <p className="text-gray-600">Uploading resume...</p>
              </div>
            ) : (
              <div className="space-y-3">
                <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                <div>
                  <p className="text-gray-900 font-medium">Drop your resume here</p>
                  <p className="text-gray-600 text-sm">or click to browse</p>
                </div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileInput}
                  className="hidden"
                  id="resume-upload"
                />
                <label
                  htmlFor="resume-upload"
                  className="inline-block px-4 py-2 bg-primary-600 text-white hover:bg-primary-700 transition-colors cursor-pointer font-medium"
                >
                  Choose File
                </label>
                <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 10MB</p>
              </div>
            )}
          </div>

          {/* Import from Profile */}
          <div className="text-center">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">or</span>
              </div>
            </div>
            
            <button
              onClick={handleImportFromProfile}
              className="mt-4 flex items-center space-x-2 mx-auto px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
            >
              <User className="w-4 h-4" />
              <span>Import from Profile</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;