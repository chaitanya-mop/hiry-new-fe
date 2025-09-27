import React, { useState } from 'react';
import PageHero from '../common/PageHero';
import { Search, Filter, MapPin, Award, Briefcase, Clock, Star, Eye, MessageSquare, Download, Users, Building, TrendingUp, Zap, Target, Heart, Send, Bookmark, Globe, Calendar, Mail, Phone, X, ChevronDown, SlidersHorizontal, User, CheckCircle, ArrowLeft, GraduationCap, ExternalLink } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';
import CustomSelect from '../common/CustomSelect';

const ResumeSearchPage: React.FC = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = useState<string>('');
  const [sortBy, setSortBy] = useState<'relevance' | 'experience' | 'skills' | 'updated'>('relevance');
  const [savedCandidates, setSavedCandidates] = useState<string[]>([]);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [remoteWork, setRemoteWork] = useState(false);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 300]);
  const [workAuth, setWorkAuth] = useState<string>('');
  const [availability, setAvailability] = useState<string>('');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(null);

  // Only employers can access this page
  if (user?.userType !== 'employer') {
    return (
      <div className="page-container section-spacing">
        <div className="container-narrow">
          <div className="card-elevated p-12 text-center">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="heading-lg mb-4">Access Denied</h2>
            <p className="text-body">This page is only available to employers.</p>
          </div>
        </div>
      </div>
    );
  }

  const experienceOptions = [
    { value: '', label: 'Any Experience Level' },
    { value: 'entry', label: 'Entry Level (0-2 years)' },
    { value: 'mid', label: 'Mid Level (3-5 years)' },
    { value: 'senior', label: 'Senior Level (6-10 years)' },
    { value: 'lead', label: 'Lead Level (10+ years)' },
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'experience', label: 'Experience' },
    { value: 'skills', label: 'Skills Match' },
    { value: 'updated', label: 'Recently Updated' },
  ];

  const workAuthOptions = [
    { value: '', label: 'Any Work Authorization' },
    { value: 'us-citizen', label: 'US Citizen' },
    { value: 'green-card', label: 'Green Card' },
    { value: 'h1b', label: 'H1B' },
    { value: 'opt', label: 'OPT' },
  ];

  const availabilityOptions = [
    { value: '', label: 'Any Availability' },
    { value: 'actively-looking', label: 'Actively Looking' },
    { value: 'open-to-opportunities', label: 'Open to Opportunities' },
    { value: 'not-looking', label: 'Not Looking' },
  ];

  const popularSkills = [
    'React', 'JavaScript', 'Python', 'AWS', 'Node.js', 'TypeScript', 
    'Docker', 'Kubernetes', 'Machine Learning', 'SQL', 'Figma', 'User Research'
  ];

  const candidates = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'Senior Product Designer',
      location: 'San Francisco, CA',
      experience: '8 years',
      skills: ['React', 'Figma', 'User Research', 'Design Systems', 'Prototyping'],
      summary: 'Passionate product designer with 8+ years of experience creating user-centered digital experiences.',
      currentCompany: 'TechCorp',
      education: 'UC Berkeley - BA Graphic Design',
      lastUpdated: '2 days ago',
      matchScore: 95,
      availability: 'Open to opportunities',
      salaryExpectation: '$150k - $200k',
      remote: true,
      profileViews: 234,
      avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      portfolio: 'https://sarahjohnson.design',
      responseRate: 85,
      lastActive: '1 day ago',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 123-4567'
    },
    {
      id: '2',
      name: 'Michael Chen',
      title: 'Full Stack Developer',
      location: 'Seattle, WA',
      experience: '6 years',
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
      summary: 'Full-stack developer specializing in modern web technologies and scalable applications.',
      currentCompany: 'StartupXYZ',
      education: 'MIT - BS Computer Science',
      lastUpdated: '1 week ago',
      matchScore: 88,
      availability: 'Actively looking',
      salaryExpectation: '$130k - $170k',
      remote: true,
      profileViews: 156,
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      portfolio: 'https://github.com/michaelchen',
      responseRate: 92,
      lastActive: '3 hours ago',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 234-5678'
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      title: 'UX Research Manager',
      location: 'Austin, TX',
      experience: '10 years',
      skills: ['User Research', 'Data Analysis', 'Usability Testing', 'Leadership', 'Figma'],
      summary: 'Experienced UX researcher with a track record of leading research initiatives at scale.',
      currentCompany: 'Adobe',
      education: 'Stanford - MS HCI',
      lastUpdated: '3 days ago',
      matchScore: 92,
      availability: 'Open to opportunities',
      salaryExpectation: '$160k - $220k',
      remote: false,
      profileViews: 189,
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      portfolio: 'https://emilyrodriguez.com',
      responseRate: 78,
      lastActive: '2 days ago',
      email: 'emily.rodriguez@email.com',
      phone: '+1 (555) 345-6789'
    },
    {
      id: '4',
      name: 'David Kim',
      title: 'DevOps Engineer',
      location: 'Remote',
      experience: '7 years',
      skills: ['AWS', 'Docker', 'Kubernetes', 'Python', 'Terraform'],
      summary: 'DevOps engineer focused on cloud infrastructure and automation.',
      currentCompany: 'CloudTech',
      education: 'Georgia Tech - BS Computer Science',
      lastUpdated: '5 days ago',
      matchScore: 85,
      availability: 'Actively looking',
      salaryExpectation: '$140k - $180k',
      remote: true,
      profileViews: 123,
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      portfolio: 'https://davidkim.dev',
      responseRate: 88,
      lastActive: '1 day ago',
      email: 'david.kim@email.com',
      phone: '+1 (555) 456-7890'
    }
  ];

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Actively looking':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'Open to opportunities':
        return 'text-blue-700 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const handleMessageCandidate = (candidateId: string, candidateName: string) => {
    Swal.fire({
      title: '💬 Send Message',
      html: `
        <div class="text-left">
          <p class="mb-4">Send a message to <strong>${candidateName}</strong></p>
          <textarea id="message-input" class="w-full p-3 border border-gray-300 rounded-lg" rows="4" placeholder="Type your message here..."></textarea>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send Message',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ed0055',
      preConfirm: () => {
        const message = (document.getElementById('message-input') as HTMLTextAreaElement)?.value;
        if (!message?.trim()) {
          Swal.showValidationMessage('Please enter a message');
          return false;
        }
        return message;
      }
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: '✅ Message Sent!',
          text: `Your message has been sent to ${candidateName}.`,
          icon: 'success',
          confirmButtonColor: '#ed0055',
          timer: 3000,
          timerProgressBar: true
        });
      }
    });
  };

  const handleSaveCandidate = (candidateId: string, candidateName: string) => {
    setSavedCandidates(prev => 
      prev.includes(candidateId) 
        ? prev.filter(id => id !== candidateId)
        : [...prev, candidateId]
    );
    
    const isSaved = !savedCandidates.includes(candidateId);
    Swal.fire({
      title: isSaved ? '⭐ Candidate Saved!' : '💔 Candidate Removed',
      text: isSaved 
        ? `${candidateName} has been added to your saved candidates list.`
        : `${candidateName} has been removed from your saved candidates list.`,
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 2000,
      timerProgressBar: true
    });
  };

  const handleDownloadResume = (candidateId: string, candidateName: string) => {
    Swal.fire({
      title: '📄 Downloading Resume...',
      text: `Preparing ${candidateName}'s resume for download.`,
      icon: 'info',
      confirmButtonColor: '#ed0055',
      timer: 2000,
      timerProgressBar: true
    }).then(() => {
      Swal.fire({
        title: '✅ Resume Downloaded!',
        text: 'The resume has been downloaded successfully.',
        icon: 'success',
        confirmButtonColor: '#ed0055',
        timer: 2000,
        timerProgressBar: true
      });
    });
  };

  const handleViewProfile = (candidateId: string) => {
    setSelectedCandidateId(candidateId);
  };

  const handleCloseProfile = () => {
    setSelectedCandidateId(null);
  };

  const clearAllFilters = () => {
    setSelectedSkills([]);
    setExperienceLevel('');
    setWorkAuth('');
    setAvailability('');
    setSalaryRange([0, 300]);
    setRemoteWork(false);
  };

  const activeFiltersCount = selectedSkills.length + 
    (experienceLevel ? 1 : 0) + 
    (workAuth ? 1 : 0) + 
    (availability ? 1 : 0) + 
    (remoteWork ? 1 : 0);

  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId);

  return (
    <div>
      <PageHero
        title="Find Talent"
        subtitle="Discover candidates with AI precision"
        kpis={[
          { label: 'Candidates', value: candidates.length, color: 'blue' },
          { label: 'Match', value: `${Math.round(candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length)}%`, color: 'green' },
          { label: 'Active', value: candidates.filter(c => c.availability === 'Actively looking').length, color: 'orange' },
          { label: 'Saved', value: savedCandidates.length, color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="filters" onClick={() => setShowFiltersModal(true)} className="btn-secondary">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </button>,
          <button key="search" className="btn-primary">Search</button>
        ]}
      />

      <div className="page-container section-spacing">
        {/* Compact Search Bar */}
        <div className="card-elevated p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none z-10" />
              <input
                type="text"
                placeholder="Keywords, Skills, or Company (e.g., React AND Python OR AWS)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
            <div className="w-48 relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none z-10" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
            <button className="btn-primary px-6 py-3 bg-emerald-600 hover:bg-emerald-700">
              Find Resumes
            </button>
          </div>
          
          <div className="flex items-center justify-between mt-3">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={remoteWork}
                onChange={(e) => setRemoteWork(e.target.checked)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Include talent open to remote work</span>
            </label>
            <button
              onClick={() => setShowFiltersModal(true)}
              className="btn-secondary flex items-center relative"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Advanced Filters
              {activeFiltersCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Active Filters & Results */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <span className="text-lg font-bold text-gray-900">
              {candidates.length} matches found
            </span>
            {activeFiltersCount > 0 && (
              <div className="flex items-center space-x-2">
                {selectedSkills.slice(0, 3).map((skill) => (
                  <span key={skill} className="badge badge-info text-xs">
                    {skill}
                    <button
                      onClick={() => handleSkillToggle(skill)}
                      className="ml-1 text-blue-400 hover:text-blue-600"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {selectedSkills.length > 3 && (
                  <span className="text-xs text-gray-500">+{selectedSkills.length - 3} more</span>
                )}
                {experienceLevel && (
                  <span className="badge badge-info text-xs">
                    {experienceOptions.find(opt => opt.value === experienceLevel)?.label}
                    <button
                      onClick={() => setExperienceLevel('')}
                      className="ml-1 text-blue-400 hover:text-blue-600"
                    >
                      ×
                    </button>
                  </span>
                )}
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-gray-500 hover:text-gray-700 underline"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <CustomSelect
              options={sortOptions}
              value={sortBy}
              onChange={(v) => setSortBy(v as typeof sortBy)}
              size="sm"
              className="w-40"
            />
          </div>
        </div>

        {/* Candidates Grid - Optimized for Space */}
        <div className="space-y-4">
          {candidates.map((candidate) => (
            <div key={candidate.id} className="card p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                {/* Avatar & Basic Info */}
                <div className="flex-shrink-0">
                  <img
                    src={candidate.avatar}
                    alt={candidate.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                </div>

                {/* Main Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-bold text-gray-900 truncate">{candidate.name}</h3>
                        <div className="flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full">
                          <Star className="w-3 h-3 text-emerald-600 fill-current" />
                          <span className="text-xs font-bold text-emerald-700">{candidate.matchScore}%</span>
                        </div>
                      </div>
                      <p className="text-primary-600 font-medium text-sm mb-1">{candidate.title}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {candidate.location}
                        </span>
                        <span className="flex items-center">
                          <Briefcase className="w-3 h-3 mr-1" />
                          {candidate.experience}
                        </span>
                        <span className="flex items-center">
                          <Building className="w-3 h-3 mr-1" />
                          {candidate.currentCompany}
                        </span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleSaveCandidate(candidate.id, candidate.name)}
                      className={`p-2 rounded-lg transition-colors ${
                        savedCandidates.includes(candidate.id)
                          ? 'text-red-500 bg-red-50'
                          : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${savedCandidates.includes(candidate.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Skills & Availability */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex flex-wrap gap-1">
                      {candidate.skills.slice(0, 4).map((skill, index) => (
                        <span key={index} className="skill-tag skill-tag-secondary text-xs">
                          {skill}
                        </span>
                      ))}
                      {candidate.skills.length > 4 && (
                        <span className="text-xs text-gray-500">+{candidate.skills.length - 4}</span>
                      )}
                    </div>
                    <span className={`badge text-xs ${getAvailabilityColor(candidate.availability)}`}>
                      {candidate.availability}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-gray-700 line-clamp-2 mb-3">{candidate.summary}</p>

                  {/* Metrics Row */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4 text-xs">
                      <span className="flex items-center text-gray-600">
                        <Eye className="w-3 h-3 mr-1" />
                        {candidate.profileViews} views
                      </span>
                      <span className="flex items-center text-gray-600">
                        <Clock className="w-3 h-3 mr-1" />
                        {candidate.lastActive}
                      </span>
                      <span className="flex items-center text-emerald-600">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {candidate.responseRate}% response
                      </span>
                    </div>
                    <div className="text-sm font-bold text-emerald-600">
                      {candidate.salaryExpectation}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleViewProfile(candidate.id)}
                      className="btn-secondary text-xs px-3 py-2 flex items-center"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View Profile
                    </button>
                    <button 
                      onClick={() => handleDownloadResume(candidate.id, candidate.name)}
                      className="btn-secondary text-xs px-3 py-2 flex items-center"
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Resume
                    </button>
                    <button 
                      onClick={() => handleMessageCandidate(candidate.id, candidate.name)}
                      className="btn-primary text-xs px-3 py-2 flex items-center"
                    >
                      <Send className="w-3 h-3 mr-1" />
                      Contact
                    </button>
                    {candidate.portfolio && (
                      <a
                        href={candidate.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-xs px-3 py-2 flex items-center"
                      >
                        <Globe className="w-3 h-3 mr-1" />
                        Portfolio
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Save Search CTA */}
        <div className="card p-4 bg-blue-50 border-blue-200 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bookmark className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">
                Save your search and get matching candidate resumes via email!
              </span>
            </div>
            <button className="btn-primary bg-blue-600 hover:bg-blue-700 text-sm">
              Save Search
            </button>
          </div>
        </div>
      </div>

      {/* Candidate Profile Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Profile Header */}
            <div className="relative">
              <div className="h-32 bg-gradient-to-r from-primary-500 to-blue-600"></div>
              <button
                onClick={handleCloseProfile}
                className="absolute top-4 right-4 p-2 bg-white rounded-full text-gray-600 hover:text-gray-800 transition-colors shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="absolute -bottom-12 left-8">
                <img
                  src={selectedCandidate.avatar}
                  alt={selectedCandidate.name}
                  className="w-24 h-24 rounded-full border-4 border-white shadow-xl"
                />
              </div>
            </div>

            {/* Profile Content */}
            <div className="pt-16 pb-8 px-8 max-h-[calc(90vh-120px)] overflow-y-auto">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{selectedCandidate.name}</h1>
                  <p className="text-xl text-gray-700 mt-1">{selectedCandidate.title}</p>
                  <div className="flex items-center space-x-4 mt-3 text-gray-600">
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {selectedCandidate.location}
                    </span>
                    <span className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {selectedCandidate.experience}
                    </span>
                    <span className="flex items-center">
                      <Building className="w-4 h-4 mr-1" />
                      {selectedCandidate.currentCompany}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-sm">
                    <span className={`badge ${getAvailabilityColor(selectedCandidate.availability)}`}>
                      {selectedCandidate.availability}
                    </span>
                    <span className="text-emerald-600 font-bold">
                      {selectedCandidate.salaryExpectation}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => handleMessageCandidate(selectedCandidate.id, selectedCandidate.name)}
                    className="btn-primary flex items-center"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Contact
                  </button>
                  <button
                    onClick={() => handleDownloadResume(selectedCandidate.id, selectedCandidate.name)}
                    className="btn-secondary flex items-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Resume
                  </button>
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{selectedCandidate.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{selectedCandidate.phone}</span>
                </div>
                {selectedCandidate.portfolio && (
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Globe className="w-4 h-4" />
                    <a href={selectedCandidate.portfolio} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                      Portfolio
                    </a>
                  </div>
                )}
              </div>

              {/* About */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">About</h2>
                <p className="text-gray-700 leading-relaxed">{selectedCandidate.summary}</p>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedCandidate.skills.map((skill, index) => (
                    <span key={index} className="skill-tag skill-tag-primary">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Experience</h2>
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedCandidate.title}</h3>
                      <p className="text-primary-600 font-medium">{selectedCandidate.currentCompany}</p>
                      <p className="text-gray-600 text-sm">{selectedCandidate.experience} experience</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Education</h2>
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedCandidate.education}</h3>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{selectedCandidate.profileViews}</div>
                  <div className="text-sm text-blue-700">Profile Views</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{selectedCandidate.responseRate}%</div>
                  <div className="text-sm text-green-700">Response Rate</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{selectedCandidate.matchScore}%</div>
                  <div className="text-sm text-purple-700">Match Score</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Right-Side Filters Modal */}
      {showFiltersModal && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-md shadow-2xl flex flex-col">
            <div className="p-6 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                  <p className="text-sm text-gray-600">Refine your search</p>
                </div>
                <button
                  onClick={() => setShowFiltersModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                {/* Skills */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    <Award className="w-4 h-4 inline mr-2" />
                    Skills ({selectedSkills.length} selected)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {popularSkills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => handleSkillToggle(skill)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          selectedSkills.includes(skill)
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Experience Level */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    <Briefcase className="w-4 h-4 inline mr-2" />
                    Experience Level
                  </label>
                  <CustomSelect
                    options={experienceOptions}
                    value={experienceLevel}
                    onChange={setExperienceLevel}
                  />
                </div>

                {/* Work Authorization */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    <CheckCircle className="w-4 h-4 inline mr-2" />
                    Work Authorization
                  </label>
                  <CustomSelect
                    options={workAuthOptions}
                    value={workAuth}
                    onChange={setWorkAuth}
                  />
                </div>

                {/* Availability */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Availability
                  </label>
                  <CustomSelect
                    options={availabilityOptions}
                    value={availability}
                    onChange={setAvailability}
                  />
                </div>

                {/* Salary Range */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    <Star className="w-4 h-4 inline mr-2" />
                    Salary Range: ${salaryRange[0]}k - ${salaryRange[1]}k
                  </label>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-600">Minimum: ${salaryRange[0]}k</label>
                      <input
                        type="range"
                        min="0"
                        max="300"
                        value={salaryRange[0]}
                        onChange={(e) => setSalaryRange([parseInt(e.target.value), salaryRange[1]])}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">Maximum: ${salaryRange[1]}k</label>
                      <input
                        type="range"
                        min="0"
                        max="300"
                        value={salaryRange[1]}
                        onChange={(e) => setSalaryRange([salaryRange[0], parseInt(e.target.value)])}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Remote Work */}
                <div>
                  <label className="flex items-center space-x-3 cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      checked={remoteWork}
                      onChange={(e) => setRemoteWork(e.target.checked)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <div>
                      <span className="text-sm font-bold text-gray-900">Remote Work</span>
                      <p className="text-xs text-gray-600">Include candidates open to remote work</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
              <div className="flex items-center justify-between">
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-gray-600 hover:text-gray-800 underline"
                >
                  Clear All Filters
                </button>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowFiltersModal(false)}
                    className="btn-primary"
                  >
                    Apply Filters ({activeFiltersCount})
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeSearchPage;