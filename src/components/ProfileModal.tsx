import React from 'react';
import { X, MapPin, Briefcase, GraduationCap, Edit, Star, UserPlus, MessageSquare, Mail, Phone, Globe, Calendar, Award, Users } from 'lucide-react';

interface ProfileModalProps {
  person?: any;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ person, onClose }) => {
  // Use person data if provided, otherwise use default profile data
  const profileData = person || {
    name: 'Sarah Johnson',
    title: 'Senior Product Designer at TechCorp',
    avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    company: 'TechCorp',
    location: 'San Francisco, California, United States',
    connections: 500,
    mutualConnections: 12,
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    website: 'www.sarahjohnson.design'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
        {/* Header */}
        <div className="relative">
          <div className="h-48 bg-gradient-to-r from-primary-500 to-primary-600"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white rounded-full text-gray-600 hover:text-gray-800 transition-colors shadow-lg z-10"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="absolute -bottom-16 left-8">
            <img
              src={profileData.avatar}
              alt={profileData.name}
              className="w-32 h-32 rounded-full border-4 border-white shadow-xl"
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="pt-20 pb-8 px-8 bg-white">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{profileData.name}</h1>
              <p className="text-xl text-gray-700 mt-1">{profileData.title}</p>
              <p className="text-gray-600 flex items-center mt-2">
                <MapPin className="w-4 h-4 mr-1" />
                {profileData.location}
              </p>
              <p className="text-blue-600 font-medium mt-1">{profileData.connections}+ connections</p>
              {profileData.mutualConnections && (
                <p className="text-gray-500 text-sm mt-1">
                  <Users className="w-4 h-4 mr-1 inline" />
                  {profileData.mutualConnections} mutual connections
                </p>
              )}
            </div>
            <div className="flex space-x-2">
              <button className="px-6 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors font-medium flex items-center">
                <UserPlus className="w-4 h-4 mr-2" />
                Connect
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium flex items-center">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition-colors font-medium">
                More
              </button>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
            {profileData.email && (
              <div className="flex items-center space-x-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{profileData.email}</span>
              </div>
            )}
            {profileData.phone && (
              <div className="flex items-center space-x-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{profileData.phone}</span>
              </div>
            )}
            {profileData.website && (
              <div className="flex items-center space-x-2 text-gray-600">
                <Globe className="w-4 h-4" />
                <a href={`https://${profileData.website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                  {profileData.website}
                </a>
              </div>
            )}
          </div>
        </div>
        
        {/* About */}
        <div className="px-8 pb-6 bg-white">
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">
              {person?.summary || `Passionate product designer with 8+ years of experience creating user-centered digital experiences. 
              I specialize in design systems, user research, and cross-functional collaboration. Currently leading 
              design for ${profileData.company || 'TechCorp'}'s flagship product used by millions worldwide.`}
            </p>
          </div>

          {/* Experience */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Experience</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Senior Product Designer</h3>
                  <p className="text-primary-600 font-medium">{profileData.company || 'TechCorp'}</p>
                  <p className="text-gray-600 text-sm">Jan 2021 - Present · 3 yrs</p>
                  <p className="text-gray-600 text-sm">{profileData.location}</p>
                  <p className="text-gray-700 mt-2">
                    Lead design for core product features, manage design system, and collaborate with 
                    engineering and product teams to deliver exceptional user experiences.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Product Designer</h3>
                  <p className="text-primary-600 font-medium">StartupXYZ</p>
                  <p className="text-gray-600 text-sm">Jun 2018 - Dec 2020 · 2 yrs 7 mos</p>
                  <p className="text-gray-600 text-sm">San Francisco, California, United States</p>
                  <p className="text-gray-700 mt-2">
                    Designed mobile and web experiences for fintech startup. Conducted user research 
                    and usability testing to inform design decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Education</h2>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Bachelor of Arts - BA, Graphic Design</h3>
                <p className="text-primary-600 font-medium">University of California, Berkeley</p>
                <p className="text-gray-600 text-sm">2014 - 2018</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {[
                'User Experience Design',
                'Product Design',
                'Figma',
                'User Research',
                'Design Systems',
                'Prototyping',
                'Wireframing',
                'Visual Design'
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                  <Award className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">Completed React.js certification</p>
                  <p className="text-xs text-gray-500">2 days ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">Updated work experience</p>
                  <p className="text-xs text-gray-500">1 week ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-900 font-medium">Connected with 5 new professionals</p>
                  <p className="text-xs text-gray-500">2 weeks ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;