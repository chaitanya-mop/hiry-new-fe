import React from 'react';
import { Home, Briefcase, Users, Building, Search, FileText, Award, File, Zap, Target, Plus, BookOpen, MessageSquare, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import type { Page, UserType } from '../App';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  userType: UserType;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange, userType, isOpen, onClose }) => {
  const { user } = useAuth();

  const jobSeekerNavItems = [
    { id: 'dashboard' as Page, icon: Home, label: 'Dashboard', description: 'Overview & insights' },
    { id: 'jobs' as Page, icon: Briefcase, label: 'Jobs', description: 'Browse opportunities' },
    { id: 'smart-push' as Page, icon: Zap, label: 'Smart Push', description: 'AI notifications' },
    { id: 'skills' as Page, icon: Award, label: 'Skills', description: 'Manage skills' },
    { id: 'learn' as Page, icon: BookOpen, label: 'Learn', description: 'Learning paths' },
  ];

  const employerNavItems = [
    { id: 'employer-dashboard' as Page, icon: Home, label: 'Dashboard', description: 'Hiring overview' },
    { id: 'resume-search' as Page, icon: Search, label: 'Find Talent', description: 'Search candidates' },
    { id: 'smart-screen' as Page, icon: Target, label: 'Smart Screen', description: 'Skill assessments' },
    { id: 'post-job' as Page, icon: Plus, label: 'Post Job', description: 'Create job posting' },
    { id: 'bench' as Page, icon: Users, label: 'The Bench', description: 'Candidate bench sales' },
    { id: 'playground' as Page, icon: MessageSquare, label: 'Playground', description: 'Recruiter collaboration' },
  ];

  const navItems = userType === 'employer' ? employerNavItems : jobSeekerNavItems;

  const handleNavClick = (pageId: Page) => {
    onPageChange(pageId);
    onClose(); // Close sidebar on mobile after navigation
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-72 sidebar-modern z-50 transform sidebar-transition flex flex-col shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:z-20
      `}>
        {/* Logo */}
        <div className="h-20 flex items-center px-8 border-b border-gray-200/50 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gradient-primary">Hiry AI</span>
              <div className="text-xs text-gray-500 font-medium">
                {userType === 'employer' ? 'Employer Portal' : 'Job Seeker'}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-6 py-8 space-y-3 overflow-y-auto">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`
                w-full nav-item group
                ${currentPage === item.id ? 'nav-item-active' : 'nav-item-inactive'}
              `}
            >
              <div className="flex items-center space-x-4">
                <div className={`
                  w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200
                  ${currentPage === item.id 
                    ? 'bg-white/20 shadow-lg' 
                    : 'bg-gray-100 group-hover:bg-gray-200'
                  }
                `}>
                  <item.icon className={`
                    w-5 h-5 transition-colors duration-200
                    ${currentPage === item.id ? 'text-white' : 'text-gray-600 group-hover:text-gray-900'}
                  `} />
                </div>
                <div className="text-left">
                  <div className={`
                    font-semibold text-sm
                    ${currentPage === item.id ? 'text-white' : 'text-gray-900'}
                  `}>
                    {item.label}
                  </div>
                  <div className={`
                    text-xs
                    ${currentPage === item.id ? 'text-white/80' : 'text-gray-500'}
                  `}>
                    {item.description}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </nav>

        {/* User Profile Footer */}
        <div className="border-t border-gray-200/50 p-3 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <img
              src={userType === 'job-seeker' 
                ? (user?.profile as any)?.avatar || 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=48&h=48&fit=crop'
                : (user?.profile as any)?.logo || 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=48&h=48&fit=crop'
              }
              alt="Profile"
              className="w-10 h-10 rounded-xl object-cover shadow-sm flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">
                {userType === 'job-seeker' 
                  ? `${(user?.profile as any)?.firstName} ${(user?.profile as any)?.lastName}`
                  : (user?.profile as any)?.companyName
                }
              </p>
              <p className="text-sm text-gray-500 truncate">
                {userType === 'job-seeker' 
                  ? (user?.profile as any)?.title
                  : (user?.profile as any)?.industry
                }
              </p>
              {userType === 'employer' && (
                <button 
                  onClick={() => onPageChange('profile')}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium mt-1 transition-colors"
                >
                  Manage Organization
                </button>
              )}
              {userType === 'job-seeker' && (
                <button 
                  onClick={() => onPageChange('profile')}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium mt-1 transition-colors"
                >
                  Manage Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;