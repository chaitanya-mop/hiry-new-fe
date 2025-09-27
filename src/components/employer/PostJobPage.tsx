import React, { useState } from 'react';
import PageHero from '../common/PageHero';
import { ArrowLeft, MapPin, DollarSign, Clock, Users, Briefcase, Award, Plus, X, Building, Calendar, Save, Send, Globe, Target, Zap, FileText, Eye, CheckCircle, Lightbulb, BarChart3 } from 'lucide-react';
import Swal from 'sweetalert2';
import CustomSelect from '../common/CustomSelect';

interface PostJobPageProps {
  onBack?: () => void;
}

const PostJobPage: React.FC<PostJobPageProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    title: '',
    company: 'TechCorp Solutions',
    location: '',
    type: 'Full-time',
    remote: false,
    salaryMin: '',
    salaryMax: '',
    currency: 'USD',
    description: '',
    responsibilities: [''],
    requirements: [''],
    skills: [] as string[],
    benefits: [''],
    department: '',
    experienceLevel: '',
    applicationDeadline: '',
    startDate: ''
  });

  const [newSkill, setNewSkill] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
  const experienceLevels = ['Entry Level', 'Associate', 'Mid-Senior Level', 'Director', 'Executive'];
  const departments = ['Engineering', 'Product', 'Design', 'Marketing', 'Sales', 'Operations', 'HR', 'Finance'];
  const currencies = ['USD', 'EUR', 'GBP', 'CAD'];

  const departmentOptions = [
    { value: '', label: 'Select Department' },
    ...departments.map(dept => ({ value: dept, label: dept }))
  ];

  const jobTypeOptions = jobTypes.map(type => ({ value: type, label: type }));

  const experienceLevelOptions = [
    { value: '', label: 'Select Experience Level' },
    ...experienceLevels.map(level => ({ value: level, label: level }))
  ];

  const currencyOptions = currencies.map(currency => ({ 
    value: currency, 
    label: currency === 'USD' ? 'USD ($)' : 
           currency === 'EUR' ? 'EUR (€)' : 
           currency === 'GBP' ? 'GBP (£)' : 
           'CAD (C$)' 
  }));

  const popularSkills = [
    'React', 'JavaScript', 'Python', 'AWS', 'Node.js', 'TypeScript',
    'Docker', 'Kubernetes', 'Machine Learning', 'SQL', 'Git', 'Agile',
    'Figma', 'Product Management', 'Data Analysis', 'Leadership'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayFieldChange = (field: string, index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].map((item: string, i: number) => 
        i === index ? value : item
      )
    }));
  };

  const addArrayField = (field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field as keyof typeof prev], '']
    }));
  };

  const removeArrayField = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].filter((_: any, i: number) => i !== index)
    }));
  };

  const addSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
    }
    setNewSkill('');
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.location || !formData.description) {
      Swal.fire({
        title: '⚠️ Missing Information',
        text: 'Please fill in all required fields (Title, Location, Description).',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#ed0055'
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      Swal.fire({
        title: '🎉 Job Posted Successfully!',
        html: `
          <div class="text-left space-y-3">
            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
              <p class="font-semibold text-green-900">${formData.title}</p>
              <p class="text-green-700">${formData.company} • ${formData.location}</p>
            </div>
            <p class="text-gray-600">Your job posting is now live and candidates can start applying!</p>
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p class="text-sm text-blue-800">💡 <strong>Pro Tip:</strong> Use Smart Screen to create skill assessments for applicants</p>
            </div>
          </div>
        `,
        icon: 'success',
        confirmButtonText: 'View Job Posting',
        confirmButtonColor: '#ed0055',
        timer: 6000,
        timerProgressBar: true
      }).then(() => {
        if (onBack) {
          onBack();
        }
      });
    }, 2000);
  };

  const handleSaveDraft = () => {
    Swal.fire({
      title: '💾 Draft Saved!',
      text: 'Your job posting has been saved as a draft. You can continue editing it later.',
      icon: 'success',
      confirmButtonText: 'Great!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true
    });
  };

  const completionPercentage = Math.round(
    (Object.values(formData).filter(value => 
      Array.isArray(value) ? value.some(v => v.trim()) : value && value.toString().trim()
    ).length / Object.keys(formData).length) * 100
  );

  return (
    <div>
      <PageHero
        title="Create Job Posting"
        subtitle="Attract top talent with compelling job descriptions"
        kpis={[
          { label: 'Complete', value: `${completionPercentage}%`, color: 'green' },
          { label: 'Skills', value: formData.skills.length, color: 'blue' },
          { label: 'Reqs', value: formData.requirements.filter(r => r.trim()).length, color: 'orange' },
          { label: 'Benefits', value: formData.benefits.filter(b => b.trim()).length, color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="save" onClick={handleSaveDraft} className="btn-secondary">
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </button>,
          <button key="publish" onClick={handleSubmit} disabled={completionPercentage < 60} className="btn-primary disabled:opacity-50">
            <Send className="w-4 h-4 mr-2" />
            Publish Job
          </button>
        ]}
      />

      <div className="page-container section-spacing">
        <form onSubmit={handleSubmit} className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Form Column - 2/3 width */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Basic Job Information */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Job Information</h2>
                      <p className="text-sm text-gray-600">Basic details about the position</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Job Title *
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g. Senior Frontend Developer"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Department
                      </label>
                      <CustomSelect
                        options={departmentOptions}
                        value={formData.department}
                        onChange={(value) => handleInputChange('department', value)}
                        placeholder="Select Department"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Job Type
                      </label>
                      <CustomSelect
                        options={jobTypeOptions}
                        value={formData.type}
                        onChange={(value) => handleInputChange('type', value)}
                        placeholder="Select Type"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Location *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => handleInputChange('location', e.target.value)}
                          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="San Francisco, CA"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Experience Level
                      </label>
                      <CustomSelect
                        options={experienceLevelOptions}
                        value={formData.experienceLevel}
                        onChange={(value) => handleInputChange('experienceLevel', value)}
                        placeholder="Select Level"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.remote}
                          onChange={(e) => handleInputChange('remote', e.target.checked)}
                          className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm font-semibold text-gray-700">Remote work available</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compensation */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Compensation</h2>
                      <p className="text-sm text-gray-600">Salary range and benefits</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Currency
                      </label>
                      <CustomSelect
                        options={currencyOptions}
                        value={formData.currency}
                        onChange={(value) => handleInputChange('currency', value)}
                        placeholder="USD"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Min Salary
                      </label>
                      <input
                        type="number"
                        value={formData.salaryMin}
                        onChange={(e) => handleInputChange('salaryMin', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="80,000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Max Salary
                      </label>
                      <input
                        type="number"
                        value={formData.salaryMax}
                        onChange={(e) => handleInputChange('salaryMax', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="120,000"
                      />
                    </div>
                    <div className="flex items-end">
                      <div className="w-full text-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="text-sm font-semibold text-gray-900">
                          {formData.currency} {formData.salaryMin || '0'} - {formData.salaryMax || '0'}
                        </div>
                        <div className="text-xs text-gray-500">Preview</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Job Description</h2>
                      <p className="text-sm text-gray-600">Detailed role description *</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    placeholder="Describe the role, company culture, and what makes this opportunity exciting..."
                    required
                  />
                </div>
              </div>

              {/* Required Skills */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                        <Award className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">Required Skills</h2>
                        <p className="text-sm text-gray-600">{formData.skills.length} skills selected</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                        placeholder="Add skill"
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill(newSkill))}
                      />
                      <button
                        type="button"
                        onClick={() => addSkill(newSkill)}
                        className="px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Popular Skills */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Popular Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {popularSkills.map(skill => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => addSkill(skill)}
                          disabled={formData.skills.includes(skill)}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Selected Skills */}
                  {formData.skills.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 mb-3">Selected Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.map(skill => (
                          <span key={skill} className="inline-flex items-center px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-sm font-medium border border-primary-200">
                            {skill}
                            <button
                              type="button"
                              onClick={() => removeSkill(skill)}
                              className="ml-2 text-primary-400 hover:text-primary-600"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Responsibilities & Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-gray-900">Responsibilities</h2>
                          <p className="text-sm text-gray-600">{formData.responsibilities.filter(r => r.trim()).length} items</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addArrayField('responsibilities')}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-3">
                      {formData.responsibilities.map((responsibility, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <input
                            type="text"
                            value={responsibility}
                            onChange={(e) => handleArrayFieldChange('responsibilities', index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                            placeholder="e.g. Design user interfaces"
                          />
                          {formData.responsibilities.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeArrayField('responsibilities', index)}
                              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-gray-900">Requirements</h2>
                          <p className="text-sm text-gray-600">{formData.requirements.filter(r => r.trim()).length} items</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addArrayField('requirements')}
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-3">
                      {formData.requirements.map((requirement, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <input
                            type="text"
                            value={requirement}
                            onChange={(e) => handleArrayFieldChange('requirements', index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                            placeholder="e.g. 5+ years React experience"
                          />
                          {formData.requirements.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeArrayField('requirements', index)}
                              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Benefits & Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                          <Award className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-gray-900">Benefits & Perks</h2>
                          <p className="text-sm text-gray-600">{formData.benefits.filter(b => b.trim()).length} benefits</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addArrayField('benefits')}
                        className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-3">
                      {formData.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <input
                            type="text"
                            value={benefit}
                            onChange={(e) => handleArrayFieldChange('benefits', index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                            placeholder="e.g. Health insurance"
                          />
                          {formData.benefits.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeArrayField('benefits', index)}
                              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-gray-900">Timeline</h2>
                        <p className="text-sm text-gray-600">Important dates</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Application Deadline
                        </label>
                        <input
                          type="date"
                          value={formData.applicationDeadline}
                          onChange={(e) => handleInputChange('applicationDeadline', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Expected Start Date
                        </label>
                        <input
                          type="date"
                          value={formData.startDate}
                          onChange={(e) => handleInputChange('startDate', e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - 1/3 width */}
            <div className="space-y-6">
              
              {/* Progress Tracker */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Progress</h3>
                      <p className="text-sm text-gray-600">Form completion</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-3">{completionPercentage}%</div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                    <div
                      className="bg-primary-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${completionPercentage}%` }}
                    />
                  </div>
                  <div className="text-sm text-gray-600">
                    {completionPercentage >= 60 ? 'Ready to publish!' : 'Complete more fields to publish'}
                  </div>
                </div>
              </div>

              {/* Live Preview */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Eye className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Live Preview</h3>
                      <p className="text-sm text-gray-600">How candidates see it</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      {formData.title || 'Job Title'}
                    </h4>
                    <p className="text-primary-600 font-semibold mb-3">
                      {formData.company}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {formData.location || 'Location'}
                      </span>
                      {formData.remote && (
                        <span className="px-2 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium">
                          Remote
                        </span>
                      )}
                    </div>
                    {(formData.salaryMin || formData.salaryMax) && (
                      <div className="text-green-600 font-bold mb-3">
                        {formData.currency} {formData.salaryMin || '0'} - {formData.salaryMax || '0'}
                      </div>
                    )}
                    <p className="text-gray-700 text-sm line-clamp-3">
                      {formData.description || 'Job description will appear here...'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Stats */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Form Stats</h3>
                      <p className="text-sm text-gray-600">Current progress</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Skills:</span>
                      <span className="text-sm font-bold text-gray-900">{formData.skills.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Responsibilities:</span>
                      <span className="text-sm font-bold text-gray-900">{formData.responsibilities.filter(r => r.trim()).length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Requirements:</span>
                      <span className="text-sm font-bold text-gray-900">{formData.requirements.filter(r => r.trim()).length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Benefits:</span>
                      <span className="text-sm font-bold text-gray-900">{formData.benefits.filter(b => b.trim()).length}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-6">
                  <div className="space-y-3">
                    <button
                      type="submit"
                      disabled={isSubmitting || completionPercentage < 60}
                      className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors font-semibold flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                          Publishing...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-3" />
                          Publish Job
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveDraft}
                      className="w-full px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold flex items-center justify-center"
                    >
                      <Save className="w-5 h-5 mr-3" />
                      Save Draft
                    </button>
                    {onBack && (
                      <button
                        type="button"
                        onClick={onBack}
                        className="w-full px-6 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors font-medium flex items-center justify-center"
                      >
                        <ArrowLeft className="w-5 h-5 mr-3" />
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Pro Tips */}
              <div className="bg-blue-50 rounded-xl border border-blue-200">
                <div className="p-6 border-b border-blue-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Lightbulb className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-blue-900">Pro Tips</h3>
                      <p className="text-sm text-blue-700">Best practices for job postings</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">Use specific skill requirements</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">Include salary range for better response</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">Mention remote work if available</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">Add compelling benefits</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJobPage;