import React, { useState, useRef, useEffect } from 'react';
import { User, Building, Settings, HelpCircle, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const AccountMenu: React.FC = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const userType = user?.userType || 'job-seeker';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsOpen(!isOpen);
    }
  };

  const handleMenuItemClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  const handleMyProfile = () => {
    // Navigate to user profile
    console.log('Navigate to My Profile');
  };

  const handleOrganization = () => {
    // Navigate to company/organization profile
    console.log('Navigate to Organization');
  };

  const handleSettings = () => {
    // Navigate to settings
    console.log('Navigate to Settings');
  };

  const handleHelp = () => {
    // Navigate to help
    console.log('Navigate to Help');
  };

  const getUserAvatar = () => {
    if (userType === 'job-seeker') {
      return (user?.profile as any)?.avatar || 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=36&h=36&fit=crop';
    } else {
      return (user?.profile as any)?.logo || 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=36&h=36&fit=crop';
    }
  };

  const getUserInitials = () => {
    if (userType === 'job-seeker') {
      const profile = user?.profile as any;
      return `${profile?.firstName?.[0] || 'S'}${profile?.lastName?.[0] || 'J'}`;
    } else {
      const profile = user?.profile as any;
      return profile?.companyName?.[0] || 'T';
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className="h-9 w-9 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200 hover:shadow-md"
        aria-label="Account menu"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <img
          src={getUserAvatar()}
          alt="Account"
          className="w-9 h-9 rounded-full object-cover border-2 border-gray-200"
          onError={(e) => {
            // Fallback to initials if image fails
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = `
                <div class="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                  ${getUserInitials()}
                </div>
              `;
            }
          }}
        />
        <ChevronDown className="absolute -bottom-1 -right-1 w-3 h-3 text-gray-400 bg-white rounded-full" />
      </button>

      {isOpen && (
        <div
          className="absolute top-full right-0 mt-2 w-60 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50"
          role="menu"
          aria-orientation="vertical"
        >
          {/* User Info Header */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <img
                src={getUserAvatar()}
                alt="Account"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {userType === 'job-seeker' 
                    ? `${(user?.profile as any)?.firstName} ${(user?.profile as any)?.lastName}`
                    : (user?.profile as any)?.companyName
                  }
                </p>
                <p className="text-xs text-gray-600 truncate">
                  {userType === 'job-seeker' 
                    ? (user?.profile as any)?.title
                    : (user?.profile as any)?.industry
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <button
              onClick={() => handleMenuItemClick(handleMyProfile)}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
              role="menuitem"
            >
              <User className="w-4 h-4 mr-3 text-gray-500" />
              My Profile
            </button>

            {userType === 'employer' && (
              <button
                onClick={() => handleMenuItemClick(() => console.log('Navigate to Organization Profile'))}
                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                role="menuitem"
              >
                <Building className="w-4 h-4 mr-3 text-gray-500" />
                Organization
              </button>
            )}

            <button
              onClick={() => handleMenuItemClick(handleSettings)}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
              role="menuitem"
            >
              <Settings className="w-4 h-4 mr-3 text-gray-500" />
              Settings
            </button>

            <button
              onClick={() => handleMenuItemClick(handleHelp)}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
              role="menuitem"
            >
              <HelpCircle className="w-4 h-4 mr-3 text-gray-500" />
              Help
            </button>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 my-1"></div>

          {/* Logout */}
          <div className="py-1">
            <button
              onClick={() => handleMenuItemClick(logout)}
              className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center"
              role="menuitem"
            >
              <LogOut className="w-4 h-4 mr-3 text-red-500" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountMenu;
