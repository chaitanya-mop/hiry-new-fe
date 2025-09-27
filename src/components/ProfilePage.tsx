import React, { useState } from 'react';
import PageHero from './common/PageHero';
import { User, Mail, Phone, MapPin, Calendar, Building, Edit3, Save, X, Camera, Award, Briefcase, GraduationCap, Plus, Eye } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'experience' | 'education'>('overview');
  
  // Get profile data based on user type
  const getProfileData = () => {
    if (user?.userType === 'employer') {
      const employerProfile = user.profile as any;
      return {
        name: employerProfile.companyName || 'TechCorp Solutions',
        title: employerProfile.industry || 'Technology Company',
        location: employerProfile.location || 'San Francisco, CA',
        email: user.email,
        phone: '+1 (555) 123-4567',
        website: employerProfile.website || 'www.techcorp.com',
        bio: employerProfile.description || 'Leading technology company focused on innovative software solutions.',
        avatar: employerProfile.logo || 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        isEmployer: true
      };
    } else {
      const jobSeekerProfile = user?.profile as any;
      return {
        name: `${jobSeekerProfile?.firstName || 'Sarah'} ${jobSeekerProfile?.lastName || 'Johnson'}`,
        title: jobSeekerProfile?.title || 'Senior Product Designer',
        location: jobSeekerProfile?.location || 'San Francisco, CA',
        email: user?.email || 'sarah.johnson@email.com',
        phone: jobSeekerProfile?.phone || '+1 (555) 123-4567',
        website: 'www.sarahjohnson.design',
        bio: jobSeekerProfile?.summary || 'Passionate product designer with 8+ years of experience creating user-centered digital experiences.',
        avatar: jobSeekerProfile?.avatar || 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        isEmployer: false
      };
    }
  };

  const [profile, setProfile] = useState(getProfileData());

  const experience = [
    {
      id: '1',
      title: 'Senior Product Designer',
      company: 'TechCorp',
      duration: '2021 - Present',
      location: 'San Francisco, CA',
      description: 'Lead design for core product features, manage design system, and collaborate with engineering teams.'
    },
    {
      id: '2',
      title: 'Product Designer',
      company: 'StartupXYZ',
      duration: '2018 - 2021',
      location: 'San Francisco, CA',
      description: 'Designed mobile and web experiences for fintech startup. Conducted user research and usability testing.'
    }
  ];

  const education = [
    {
      id: '1',
      degree: 'Bachelor of Arts - Graphic Design',
      school: 'UC Berkeley',
      year: '2018',
      details: 'Magna Cum Laude'
    },
    {
      id: '2',
      degree: 'UX Design Certificate',
      school: 'General Assembly',
      year: '2019',
      details: 'Professional Certificate'
    }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save logic would go here
  };

  const handleCancel = () => {
    setProfile(getProfileData());
    setIsEditing(false);
  };

  return (
    <div>
      <PageHero
        title={profile.isEmployer ? 'Company Profile' : 'Profile'}
        subtitle={profile.isEmployer ? 'Manage company information' : 'Manage professional profile'}
        kpis={[
          { label: 'Complete', value: '97%', color: 'green' },
          { label: 'Views', value: profile.isEmployer ? '234' : '89', color: 'blue' },
          { label: 'Connections', value: profile.isEmployer ? '1.2k' : '500+', color: 'orange' },
          { label: 'Updates', value: '12', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="export" className="btn-secondary">Export</button>,
          <button key="edit" onClick={() => setIsEditing(!isEditing)} className="btn-primary">
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
        ]}
      />

      <div className="page-container section-spacing">
        {/* Profile Header */}
        <div className="card-elevated overflow-hidden">
          {/* Cover Photo */}
          <div className="h-32 bg-gradient-to-r from-primary-500 to-blue-600 relative">
            <div className="absolute -bottom-16 left-8">
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt="Profile"
                  className="w-32 h-32 rounded-xl border-4 border-white shadow-lg object-cover"
                />
                <button className="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors">
                  <Camera className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="absolute top-4 right-4 bg-white rounded-xl px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
            >
              <Edit3 className="w-4 h-4 mr-2" />
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {/* Profile Info */}
          <div className="pt-20 pb-8 px-8">
            {isEditing ? (
              <div className="space-y-6">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">
                      {profile.isEmployer ? 'Company Name' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      {profile.isEmployer ? 'Industry' : 'Job Title'}
                    </label>
                    <input
                      type="text"
                      value={profile.title}
                      onChange={(e) => setProfile({...profile, title: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile({...profile, location: e.target.value})}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({...profile, phone: e.target.value})}
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">
                    {profile.isEmployer ? 'Company Description' : 'About'}
                  </label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    rows={4}
                    className="form-textarea"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={handleSave}
                    className="btn-primary flex items-center"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                  <button
                    onClick={handleCancel}
                    className="btn-secondary flex items-center"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
                <p className="text-xl text-gray-700 mb-4">{profile.title}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    {profile.location}
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    {profile.email}
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    {profile.phone}
                  </div>
                  {profile.website && (
                    <div className="flex items-center">
                      <Building className="w-5 h-5 mr-2" />
                      {profile.website}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="card-elevated">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {[
                { id: 'overview', label: 'Overview', icon: User },
                { id: 'experience', label: 'Experience', icon: Briefcase },
                { id: 'education', label: 'Education', icon: GraduationCap }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as any)}
                  className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium transition-colors ${
                    activeTab === id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h3 className="heading-sm mb-4">
                    {profile.isEmployer ? 'Company Description' : 'About Me'}
                  </h3>
                  <p className="text-body leading-relaxed">{profile.bio}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="heading-sm mb-4">Contact Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <Mail className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">{profile.email}</span>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <Phone className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">{profile.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <MapPin className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">{profile.location}</span>
                      </div>
                      {profile.website && (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                          <Building className="w-5 h-5 text-gray-500" />
                          <span className="text-gray-700">{profile.website}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="heading-sm mb-4">Profile Stats</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <Calendar className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">Joined January 2024</span>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                        <Award className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-700">Profile 97% Complete</span>
                      </div>
                      {!profile.isEmployer && (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                          <Eye className="w-5 h-5 text-gray-500" />
                          <span className="text-gray-700">89 profile views this month</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === 'experience' && !profile.isEmployer && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="heading-sm">Work Experience</h3>
                  <button className="btn-primary flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                  </button>
                </div>
                
                <div className="space-y-6">
                  {experience.map((exp) => (
                    <div key={exp.id} className="card p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-gray-900">{exp.title}</h4>
                          <p className="text-primary-600 font-medium text-lg">{exp.company}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span>{exp.duration}</span>
                            <span>{exp.location}</span>
                          </div>
                          <p className="text-gray-700 mt-4 leading-relaxed">{exp.description}</p>
                        </div>
                        <button className="text-gray-400 hover:text-primary-600 transition-colors">
                          <Edit3 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education Tab */}
            {activeTab === 'education' && !profile.isEmployer && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="heading-sm">Education & Certifications</h3>
                  <button className="btn-primary flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Education
                  </button>
                </div>
                
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.id} className="card p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-gray-900">{edu.degree}</h4>
                          <p className="text-primary-600 font-medium text-lg">{edu.school}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span>{edu.year}</span>
                            <span>{edu.details}</span>
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-primary-600 transition-colors">
                          <Edit3 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Company Details for Employers */}
            {activeTab === 'overview' && profile.isEmployer && (
              <div className="space-y-8">
                <div>
                  <h3 className="heading-sm mb-4">Company Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <label className="block text-sm font-medium text-gray-600 mb-1">Industry</label>
                        <p className="text-gray-900 font-medium">Technology</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <label className="block text-sm font-medium text-gray-600 mb-1">Company Size</label>
                        <p className="text-gray-900 font-medium">201-500 employees</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <label className="block text-sm font-medium text-gray-600 mb-1">Founded</label>
                        <p className="text-gray-900 font-medium">2015</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <label className="block text-sm font-medium text-gray-600 mb-1">Website</label>
                        <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-700 font-medium">
                          {profile.website}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="heading-sm mb-4">Company Statistics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="text-3xl font-bold text-blue-600 mb-2">23</div>
                      <div className="text-sm text-blue-800 font-medium">Active Jobs</div>
                    </div>
                    <div className="text-center p-6 bg-emerald-50 rounded-xl border border-emerald-200">
                      <div className="text-3xl font-bold text-emerald-600 mb-2">156</div>
                      <div className="text-sm text-emerald-800 font-medium">Applications</div>
                    </div>
                    <div className="text-center p-6 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="text-3xl font-bold text-purple-600 mb-2">89</div>
                      <div className="text-sm text-purple-800 font-medium">Interviews</div>
                    </div>
                    <div className="text-center p-6 bg-orange-50 rounded-xl border border-orange-200">
                      <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
                      <div className="text-sm text-orange-800 font-medium">Hires</div>
                    </div>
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

export default ProfilePage;