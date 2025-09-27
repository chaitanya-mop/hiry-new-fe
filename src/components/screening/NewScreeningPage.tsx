import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, Briefcase, Target, Zap, User } from 'lucide-react';
import { getCandidates, createScreening } from '../../lib/api';
import { Candidate } from '../../types/screening';
import Swal from 'sweetalert2';
import CustomSelect from '../common/CustomSelect';

interface NewScreeningPageProps {
  onScreeningCreated: (screeningId: string) => void;
}

const NewScreeningPage: React.FC<NewScreeningPageProps> = ({ onScreeningCreated }) => {
  const [mode, setMode] = useState<'ai' | 'expert'>('ai');
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const [jobFunction, setJobFunction] = useState('');
  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [duration, setDuration] = useState(90);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const jobFunctions = [
    'Frontend Development',
    'Backend Development',
    'Full Stack Development',
    'DevOps Engineering',
    'Data Science',
    'Product Design',
    'Mobile Development',
    'QA Engineering'
  ];

  const jobFunctionOptions = [
    { value: '', label: 'Select job function' },
    ...jobFunctions.map(func => ({ value: func, label: func }))
  ];

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    setIsLoading(true);
    try {
      const data = await getCandidates();
      setCandidates(data);
    } catch (error) {
      console.error('Failed to load candidates:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCandidateToggle = (candidateId: string) => {
    setSelectedCandidates(prev => 
      prev.includes(candidateId)
        ? prev.filter(id => id !== candidateId)
        : [...prev, candidateId]
    );
    // Clear candidate error when selection changes
    if (errors.candidates) {
      setErrors(prev => ({ ...prev, candidates: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (selectedCandidates.length === 0) {
      newErrors.candidates = 'Please select at least one candidate';
    }
    if (!title.trim()) {
      newErrors.title = 'Test title is required';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Due date is required';
    }
    if (duration < 15) {
      newErrors.duration = 'Duration must be at least 15 minutes';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsCreating(true);
    try {
      const screeningData = {
        title,
        clientName,
        jobFunction,
        dueDate,
        duration,
        type: mode,
        candidates: selectedCandidates,
        skills: [],
        questions: { mcq: [], coding: [], case: [] },
        status: 'draft' as const
      };

      const result = await createScreening(screeningData);
      onScreeningCreated(result.id);
    } catch (error) {
      console.error('Failed to create screening:', error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Assessment</h1>
          <p className="text-gray-600">Set up a comprehensive skill assessment for your candidates</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Assessment Mode */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Assessment Mode
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setMode('ai')}
                className={`p-6 border-2 rounded-xl flex flex-col items-center space-y-3 transition-all hover:shadow-md ${
                  mode === 'ai'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="p-3 bg-primary-100 rounded-full">
                  <Zap className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-lg">Artificial Intelligence</h3>
                  <p className="text-sm text-gray-600 mt-1">AI-powered question generation and scoring</p>
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => setMode('expert')}
                className={`p-6 border-2 rounded-xl flex flex-col items-center space-y-3 transition-all hover:shadow-md ${
                  mode === 'expert'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="p-3 bg-blue-100 rounded-full">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-lg">Screening Expert</h3>
                  <p className="text-sm text-gray-600 mt-1">Manual question selection and customization</p>
                </div>
              </button>
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Test Title *
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.title ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., Frontend Developer Assessment"
              />
              {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
              <label htmlFor="clientName" className="block text-sm font-medium text-gray-700 mb-2">
                Client Name
              </label>
              <input
                type="text"
                id="clientName"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., TechCorp Solutions"
              />
            </div>

            <div>
              <label htmlFor="jobFunction" className="block text-sm font-medium text-gray-700 mb-2">
                Job Function
              </label>
              <CustomSelect
                options={jobFunctionOptions}
                value={jobFunction}
                onChange={setJobFunction}
                placeholder="Select job function"
              />
            </div>

            <div>
              <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-2">
                Due Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="date"
                  id="dueDate"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.dueDate ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.dueDate && <p className="text-red-600 text-sm mt-1">{errors.dueDate}</p>}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                Test Duration (minutes) *
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="number"
                  id="duration"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value) || 0)}
                  min="15"
                  max="300"
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.duration ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="90"
                />
              </div>
              {errors.duration && <p className="text-red-600 text-sm mt-1">{errors.duration}</p>}
            </div>
          </div>

          {/* Candidate Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Shortlisted Candidates * ({selectedCandidates.length} selected)
            </label>
            
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {candidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                      selectedCandidates.includes(candidate.id)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleCandidateToggle(candidate.id)}
                  >
                    <div className="flex items-center space-x-4">
                      <input
                        type="checkbox"
                        checked={selectedCandidates.includes(candidate.id)}
                        onChange={() => handleCandidateToggle(candidate.id)}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <img
                        src={candidate.avatar}
                        alt={candidate.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{candidate.name}</h3>
                        <p className="text-sm text-gray-600">{candidate.title}</p>
                        <p className="text-xs text-gray-500">{candidate.location} • {candidate.experience}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {errors.candidates && <p className="text-red-600 text-sm mt-2">{errors.candidates}</p>}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              disabled={isCreating}
              className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center"
            >
              {isCreating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Target className="w-4 h-4 mr-2" />
                  Schedule Test
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewScreeningPage;