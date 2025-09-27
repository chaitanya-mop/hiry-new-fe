import React from 'react';
import { Bell, Menu, X, MessageSquare, Settings, FileText, Users, Home, UserCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import AccountMenu from './AccountMenu';
import type { Page } from '../App';

interface HeaderProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ isSidebarOpen, onToggleSidebar, currentPage, onPageChange }) => {
  const { user } = useAuth();
  const userType = user?.userType || 'job-seeker';

  const horizontalMenuItems = [
    { id: 'feed' as Page, icon: Home, label: 'Feed', tooltip: 'Social Feed' },
    { id: 'network' as Page, icon: UserCheck, label: 'Network', tooltip: 'Professional Network' },
    { id: 'messages' as Page, icon: MessageSquare, label: 'Messages', tooltip: 'Messages' },
  ];

  return (
    <header className="header-modern h-20 flex items-center justify-between px-6 fixed top-0 left-0 right-0 z-30 lg:left-72">
      {/* Mobile menu button */}
      <button
        onClick={onToggleSidebar}
        className="lg:hidden p-3 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
      >
        {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile: Logo */}
      <div className="lg:hidden">
        <span className="text-xl font-bold text-gradient-primary">Hiry AI</span>
      </div>

      {/* Desktop: Spacer */}
      <div className="hidden lg:flex flex-1"></div>

      {/* Right side - Actions */}
      <div className="flex items-center space-x-3">
        {/* Horizontal Menu Items */}
        <div className="hidden md:flex items-center space-x-2">
          {horizontalMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`p-3 rounded-xl transition-all duration-200 relative group ${
                currentPage === item.id
                  ? 'bg-primary-50 text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              title={item.tooltip}
            >
              <div className="flex items-center space-x-2">
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
                {item.tooltip}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
              </div>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-8 bg-gray-200"></div>

        {/* Notifications */}
        <button className="relative p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200 group">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-lg animate-pulse">
            3
          </span>
          {/* Notification dropdown preview */}
          <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-50">
            <div className="p-4 border-b border-gray-100">
              <h4 className="font-semibold text-gray-900">Notifications</h4>
            </div>
            <div className="p-2 max-h-64 overflow-y-auto">
              <div className="p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">New application received</p>
                    <p className="text-xs text-gray-500">Sarah Johnson applied for Senior Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </button>

        {/* Settings */}
        <button className="p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200" title="Settings">
          <Settings className="w-5 h-5" />
        </button>

        {/* Account Menu */}
        <AccountMenu />
      </div>
    </header>
  );
};

export default Header;