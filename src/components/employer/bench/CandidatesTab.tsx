import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, Upload, User, MapPin, Award, Clock, Filter, X, Save, Users } from 'lucide-react';
import { listBenchCandidates, createBenchCandidate, updateBenchCandidate, removeBenchCandidate } from '../../../lib/bench';
import { BenchCandidate } from '../../../types/bench';
import Swal from 'sweetalert2';
import CustomSelect from '../../common/CustomSelect';

interface CandidatesTabProps {
  onCandidateSelect: (candidateId: string) => void;
}

const CandidatesTab: React.FC<CandidatesTabProps> = ({ onCandidateSelect }) => {
  const [candidates, setCandidates] = useState<BenchCandidate[]>([]);
  const [filteredCandidates, setFilteredCandidates] = useState<BenchCandidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [workAuthFilter, setWorkAuthFilter] = useState<string>('');
  const [experienceRange, setExperienceRange] = useState<[number, number]>([0, 20]);
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('');
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState<BenchCandidate | null>(null);

  const [newCandidate, setNewCandidate] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    workAuth: 'US Citizen' as const,
    primarySkills: [] as string[],
    experienceYears: 0,
    availability: 'Available' as const,
    ratePref: '',
    notes: ''
  });

  const availabilityOptions = ['Available', 'Interviewing', 'Placed', 'Not Available'];
  const workAuthOptions = ['US Citizen', 'Green Card', 'H1B', 'OPT', 'Other'];
  const popularSkills = [
    'React', 'JavaScript', 'Python', 'Java', 'Node.js', 'TypeScript',
    'AWS', 'Docker', 'Kubernetes', 'SQL', 'MongoDB', 'PostgreSQL'
  ];

  const workAuthSelectOptions = [
    { value: '', label: 'All' },
    ...workAuthOptions.map(auth => ({ value: auth, label: auth }))
  ];

  const availabilitySelectOptions = [
    { value: '', label: 'All' },
    ...availabilityOptions.map(status => ({ value: status, label: status }))
  ];

  const workAuthFormOptions = workAuthOptions.map(auth => ({ value: auth, label: auth }));
  const availabilityFormOptions = availabilityOptions.map(status => ({ value: status, label: status }));

  useEffect(() => {
    loadCandidates();
  }, []);

  useEffect(() => {
    filterCandidates();
  }, [candidates, searchTerm, selectedSkills, workAuthFilter, experienceRange, availabilityFilter]);

  const loadCandidates = async () => {
    try {
      const data = await listBenchCandidates();
      setCandidates(data);
      
      // Fire custom event
      window.dispatchEvent(new CustomEvent('bench_candidate_refresh', { 
        detail: { count: data.length } 
      }));
    } catch (error) {
      console.error('Failed to load candidates:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterCandidates = () => {
    let filtered = candidates;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(candidate =>
        candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        candidate.primarySkills.some(skill => 
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Skills filter
    if (selectedSkills.length > 0) {
      filtered = filtered.filter(candidate =>
        selectedSkills.some(skill =>
          candidate.primarySkills.some(candidateSkill =>
            candidateSkill.toLowerCase().includes(skill.toLowerCase())
          )
        )
      );
    }

    // Work auth filter
    if (workAuthFilter) {
      filtered = filtered.filter(candidate => candidate.workAuth === workAuthFilter);
    }

    // Experience range filter
    filtered = filtered.filter(candidate =>
      candidate.experienceYears >= experienceRange[0] &&
      candidate.experienceYears <= experienceRange[1]
    );

    // Availability filter
    if (availabilityFilter) {
      filtered = filtered.filter(candidate => candidate.availability === availabilityFilter);
    }

    setFilteredCandidates(filtered);
  };

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleAddCandidate = async () => {
    if (!newCandidate.name || !newCandidate.email) {
      Swal.fire({
        title: 'Missing Information',
        text: 'Please provide at least name and email.',
        icon: 'warning',
        confirmButtonColor: '#ed0055'
      });
      return;
    }

    try {
      const candidate = await createBenchCandidate(newCandidate);
      setCandidates(prev => [...prev, candidate]);
      setNewCandidate({
        name: '',
        email: '',
        phone: '',
        location: '',
        workAuth: 'US Citizen',
        primarySkills: [],
        experienceYears: 0,
        availability: 'Available',
        ratePref: '',
        notes: ''
      });
      setShowAddDrawer(false);
      
      // Fire custom event
      window.dispatchEvent(new CustomEvent('bench_candidate_add', { 
        detail: { candidate } 
      }));

      Swal.fire({
        title: '✅ Candidate Added!',
        text: `${candidate.name} has been added to your bench.`,
        icon: 'success',
        confirmButtonColor: '#ed0055',
        timer: 3000,
        timerProgressBar: true
      });
    } catch (error) {
      console.error('Failed to add candidate:', error);
      Swal.fire({
        title: 'Error',
        text: 'Failed to add candidate. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ed0055'
      });
    }
  };

  const handleEditCandidate = (candidate: BenchCandidate) => {
    setEditingCandidate(candidate);
  };

  const handleUpdateCandidate = async () => {
    if (!editingCandidate) return;

    try {
      const updated = await updateBenchCandidate(editingCandidate.id, editingCandidate);
      setCandidates(prev => prev.map(c => c.id === updated.id ? updated : c));
      setEditingCandidate(null);

      Swal.fire({
        title: '✅ Candidate Updated!',
        text: `${updated.name} has been updated successfully.`,
        icon: 'success',
        confirmButtonColor: '#ed0055',
        timer: 3000,
        timerProgressBar: true
      });
    } catch (error) {
      console.error('Failed to update candidate:', error);
      Swal.fire({
        title: 'Error',
        text: 'Failed to update candidate. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ed0055'
      });
    }
  };

  const handleRemoveCandidate = async (candidate: BenchCandidate) => {
    const result = await Swal.fire({
      title: 'Remove Candidate?',
      text: `Are you sure you want to remove ${candidate.name} from your bench?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, remove',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280'
    });

    if (result.isConfirmed) {
      try {
        await removeBenchCandidate(candidate.id);
        setCandidates(prev => prev.filter(c => c.id !== candidate.id));

        Swal.fire({
          title: 'Removed!',
          text: `${candidate.name} has been removed from your bench.`,
          icon: 'success',
          confirmButtonColor: '#ed0055',
          timer: 3000,
          timerProgressBar: true
        });
      } catch (error) {
        console.error('Failed to remove candidate:', error);
        Swal.fire({
          title: 'Error',
          text: 'Failed to remove candidate. Please try again.',
          icon: 'error',
          confirmButtonColor: '#ed0055'
        });
      }
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available':
        return 'badge-success';
      case 'Interviewing':
        return 'badge-warning';
      case 'Placed':
        return 'badge-info';
      default:
        return 'badge-neutral';
    }
  };

  const getWorkAuthColor = (workAuth: string) => {
    switch (workAuth) {
      case 'US Citizen':
      case 'Green Card':
        return 'text-green-600 bg-green-50';
      case 'H1B':
        return 'text-blue-600 bg-blue-50';
      case 'OPT':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-16 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="card p-6">
        <div className="space-y-4">
          {/* Search and Add Button */}
          <div className="flex items-center space-x-4">
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search candidates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm"
                aria-label="Search candidates"
              />
            </div>
            <button
              onClick={() => setShowAddDrawer(true)}
              className="btn-primary flex items-center whitespace-nowrap"
              aria-label="Add new candidate to bench"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add to Bench
            </button>
          </div>

          {/* Advanced Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            <div>
              <label className="form-label">Work Authorization</label>
              <CustomSelect
                options={workAuthSelectOptions}
                value={workAuthFilter}
                onChange={setWorkAuthFilter}
                aria-label="Filter by work authorization"
              />
            </div>

            <div>
              <label className="form-label">Availability</label>
              <CustomSelect
                options={availabilitySelectOptions}
                value={availabilityFilter}
                onChange={setAvailabilityFilter}
                aria-label="Filter by availability"
              />
            </div>

            <div>
              <label className="form-label">Min Experience</label>
              <input
                type="number"
                min="0"
                max="20"
                value={experienceRange[0]}
                onChange={(e) => setExperienceRange([parseInt(e.target.value) || 0, experienceRange[1]])}
                className="form-input"
                aria-label="Minimum years of experience"
              />
            </div>

            <div>
              <label className="form-label">Max Experience</label>
              <input
                type="number"
                min="0"
                max="20"
                value={experienceRange[1]}
                onChange={(e) => setExperienceRange([experienceRange[0], parseInt(e.target.value) || 20])}
                className="form-input"
                aria-label="Maximum years of experience"
              />
            </div>
          </div>

          {/* Skills Filter */}
          <div>
            <label className="form-label">Skills</label>
            <div className="flex flex-wrap gap-2">
              {popularSkills.map(skill => (
                <button
                  key={skill}
                  onClick={() => handleSkillToggle(skill)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedSkills.includes(skill)
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  aria-label={`Filter by ${skill} skill`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Candidates Table */}
      <div className="card-elevated">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="heading-md">Bench Candidates</h2>
            <div className="text-sm text-gray-600">
              {filteredCandidates.length} of {candidates.length} candidates
            </div>
          </div>
        </div>

        {filteredCandidates.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Candidate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Skills
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Experience
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Availability
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rate Preference
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCandidates.map((candidate) => (
                  <tr key={candidate.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{candidate.name}</div>
                          <div className="text-sm text-gray-600">{candidate.email}</div>
                          {candidate.location && (
                            <div className="text-xs text-gray-500 flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {candidate.location}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {candidate.primarySkills.slice(0, 3).map((skill, index) => (
                          <span key={index} className="skill-tag skill-tag-secondary text-xs">
                            {skill}
                          </span>
                        ))}
                        {candidate.primarySkills.length > 3 && (
                          <span className="text-xs text-gray-500">
                            +{candidate.primarySkills.length - 3} more
                          </span>
                        )}
                      </div>
                      {candidate.workAuth && (
                        <div className="mt-1">
                          <span className={`badge text-xs ${getWorkAuthColor(candidate.workAuth)}`}>
                            {candidate.workAuth}
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-gray-400" />
                        <span className="font-medium text-gray-900 tabular-nums">
                          {candidate.experienceYears} years
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${getAvailabilityColor(candidate.availability)}`}>
                        {candidate.availability}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-900 tabular-nums">
                        {candidate.ratePref || 'Not specified'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => onCandidateSelect(candidate.id)}
                          className="btn-secondary text-sm"
                          aria-label={`View matches for ${candidate.name}`}
                        >
                          View Matches
                        </button>
                        <button
                          onClick={() => handleEditCandidate(candidate)}
                          className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                          aria-label={`Edit ${candidate.name}`}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleRemoveCandidate(candidate)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          aria-label={`Remove ${candidate.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Users className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="empty-state-title">No candidates found</h3>
            <p className="empty-state-description">
              {candidates.length === 0 
                ? 'Start building your bench by adding qualified candidates.'
                : 'Try adjusting your search criteria or filters.'}
            </p>
            <button
              onClick={() => setShowAddDrawer(true)}
              className="btn-primary"
            >
              Add First Candidate
            </button>
          </div>
        )}
      </div>

      {/* Add Candidate Drawer */}
      {showAddDrawer && (
        <div className="modal-overlay">
          <div className="bg-white h-full w-full max-w-md shadow-xl flex flex-col ml-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Add to Bench</h2>
                <button
                  onClick={() => setShowAddDrawer(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close add candidate form"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    value={newCandidate.name}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                    placeholder="Full name"
                    aria-required="true"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    value={newCandidate.email}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, email: e.target.value }))}
                    className="form-input"
                    placeholder="email@example.com"
                    aria-required="true"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    value={newCandidate.phone}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, phone: e.target.value }))}
                    className="form-input"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    value={newCandidate.location}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, location: e.target.value }))}
                    className="form-input"
                    placeholder="City, State"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Work Authorization</label>
                  <CustomSelect
                    options={workAuthFormOptions}
                    value={newCandidate.workAuth}
                    onChange={(value) => setNewCandidate(prev => ({ ...prev, workAuth: value as any }))}
                    aria-label="Work authorization status"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Experience (years)</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={newCandidate.experienceYears}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, experienceYears: parseInt(e.target.value) || 0 }))}
                    className="form-input"
                    aria-label="Years of experience"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Availability</label>
                  <CustomSelect
                    options={availabilityFormOptions}
                    value={newCandidate.availability}
                    onChange={(value) => setNewCandidate(prev => ({ ...prev, availability: value as any }))}
                    aria-label="Candidate availability status"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Rate Preference</label>
                  <input
                    type="text"
                    value={newCandidate.ratePref}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, ratePref: e.target.value }))}
                    className="form-input"
                    placeholder="$80-100/hr"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Primary Skills</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {popularSkills.map(skill => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => {
                          const skills = newCandidate.primarySkills.includes(skill)
                            ? newCandidate.primarySkills.filter(s => s !== skill)
                            : [...newCandidate.primarySkills, skill];
                          setNewCandidate(prev => ({ ...prev, primarySkills: skills }));
                        }}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                          newCandidate.primarySkills.includes(skill)
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        aria-label={`Toggle ${skill} skill`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                  {newCandidate.primarySkills.length > 0 && (
                    <div className="text-sm text-gray-600">
                      Selected: {newCandidate.primarySkills.join(', ')}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Notes</label>
                  <textarea
                    value={newCandidate.notes}
                    onChange={(e) => setNewCandidate(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="form-textarea"
                    placeholder="Additional notes about the candidate..."
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowAddDrawer(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddCandidate}
                  className="flex-1 btn-primary"
                >
                  Add to Bench
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Candidate Modal */}
      {editingCandidate && (
        <div className="modal-overlay">
          <div className="modal-content max-w-2xl">
            <div className="modal-header">
              <div className="flex items-center justify-between">
                <h2 className="heading-sm">Edit Candidate</h2>
                <button
                  onClick={() => setEditingCandidate(null)}
                  className="text-gray-400 hover:text-gray-600"
                  aria-label="Close edit form"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="modal-body">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    value={editingCandidate.name}
                    onChange={(e) => setEditingCandidate(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    value={editingCandidate.email}
                    onChange={(e) => setEditingCandidate(prev => prev ? ({ ...prev, email: e.target.value }) : null)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    value={editingCandidate.phone || ''}
                    onChange={(e) => setEditingCandidate(prev => prev ? ({ ...prev, phone: e.target.value }) : null)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    value={editingCandidate.location || ''}
                    onChange={(e) => setEditingCandidate(prev => prev ? ({ ...prev, location: e.target.value }) : null)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Work Authorization</label>
                  <CustomSelect
                    options={workAuthFormOptions}
                    value={editingCandidate.workAuth || 'US Citizen'}
                    onChange={(value) => setEditingCandidate(prev => prev ? ({ ...prev, workAuth: value as any }) : null)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Experience (years)</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={editingCandidate.experienceYears}
                    onChange={(e) => setEditingCandidate(prev => prev ? ({ ...prev, experienceYears: parseInt(e.target.value) || 0 }) : null)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Availability</label>
                  <CustomSelect
                    options={availabilityFormOptions}
                    value={editingCandidate.availability}
                    onChange={(value) => setEditingCandidate(prev => prev ? ({ ...prev, availability: value as any }) : null)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Rate Preference</label>
                  <input
                    type="text"
                    value={editingCandidate.ratePref || ''}
                    onChange={(e) => setEditingCandidate(prev => prev ? ({ ...prev, ratePref: e.target.value }) : null)}
                    className="form-input"
                    placeholder="$80-100/hr"
                  />
                </div>

                <div className="form-group md:col-span-2">
                  <label className="form-label">Notes</label>
                  <textarea
                    value={editingCandidate.notes || ''}
                    onChange={(e) => setEditingCandidate(prev => prev ? ({ ...prev, notes: e.target.value }) : null)}
                    rows={3}
                    className="form-textarea"
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <div className="flex space-x-3">
                <button
                  onClick={() => setEditingCandidate(null)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateCandidate}
                  className="flex-1 btn-primary flex items-center justify-center"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Update Candidate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidatesTab;