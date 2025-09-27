import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './components/common/LoginPage';
import SignupPage from './components/common/SignupPage';
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import NetworkPage from './components/common/NetworkPage';
import MessagesPage from './components/common/MessagesPage';
import ProfileViewPage from './components/common/ProfileViewPage';
import ProfileSkillsPage from './components/common/ProfilePage';
import SocialFeedPage from './components/common/SocialFeedPage';

// Job Seeker Components
import JobSeekerDashboard from './components/jobseeker/Dashboard';
import JobsApplicationsPage from './components/jobseeker/JobsApplicationsPage';
import SkillsPage from './components/jobseeker/SkillsPage';
import LearnPage from './components/jobseeker/LearnPage';
import SmartPushPage from './components/jobseeker/SmartPushPage';

// Employer Components
import EmployerDashboard from './components/employer/Dashboard';
import ResumeSearchPage from './components/employer/ResumeSearchPage';
import SmartScreenPage from './components/employer/SmartScreenPage';
import PostJobPage from './components/employer/PostJobPage';
import BenchPage from './components/employer/bench/BenchPage';
import PlaygroundPage from './components/employer/playground/PlaygroundPage';
import { createDemoUsers } from './utils/demoData';

// Initialize demo data
createDemoUsers();


export type Page = 'dashboard' | 'jobs' | 'profile' | 'skills' | 'learn' | 'smart-push' | 'employer-dashboard' | 'resume-search' | 'smart-screen' | 'post-job' | 'bench' | 'playground' | 'profile-view' | 'network' | 'messages' | 'feed';
export type UserType = 'job-seeker' | 'employer';

const AppContent: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

  const userType = user?.userType || 'job-seeker';

  // Role-based page access control
  const isJobSeekerPage = (page: Page): boolean => {
    const jobSeekerPages: Page[] = ['dashboard', 'jobs', 'profile', 'skills', 'learn', 'smart-push', 'network', 'messages', 'profile-view', 'feed'];
    return jobSeekerPages.includes(page);
  };

  const isEmployerPage = (page: Page): boolean => {
    const employerPages: Page[] = ['employer-dashboard', 'profile', 'resume-search', 'smart-screen', 'post-job', 'bench', 'playground', 'network', 'messages', 'profile-view', 'feed'];
    return employerPages.includes(page);
  };

  // Redirect to appropriate dashboard if user tries to access unauthorized page
  React.useEffect(() => {
    if (!isAuthenticated) return;
    
    if (userType === 'job-seeker' && !isJobSeekerPage(currentPage) && currentPage !== 'profile-view') {
      setCurrentPage('dashboard');
    } else if (userType === 'employer' && !isEmployerPage(currentPage) && currentPage !== 'profile-view') {
      setCurrentPage('employer-dashboard');
    }
  }, [userType, currentPage, isAuthenticated]);

  // Show login/signup pages when not authenticated
  if (!isAuthenticated) {
    return authMode === 'login' ? (
      <LoginPage onSwitchToSignup={() => setAuthMode('signup')} />
    ) : (
      <SignupPage onSwitchToLogin={() => setAuthMode('login')} />
    );
  }

  // Page change handler with role validation
  const handlePageChange = (page: Page) => {
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if ((userType === 'job-seeker' && isJobSeekerPage(page)) || page === 'profile-view') {
      setCurrentPage(page);
    } else if ((userType === 'employer' && isEmployerPage(page)) || page === 'profile-view') {
      setCurrentPage(page);
    } else {
      setCurrentPage(userType === 'employer' ? 'employer-dashboard' : 'dashboard');
    }
  };

  const handleViewProfile = (profileId: string) => {
    setSelectedProfileId(profileId);
    setCurrentPage('profile-view');
  };

  const handleBackFromProfile = () => {
    setSelectedProfileId(null);
    setCurrentPage('network');
  };

  const renderContent = () => {
    if (userType === 'job-seeker' && !isJobSeekerPage(currentPage)) {
      return <JobSeekerDashboard onPageChange={handlePageChange} />;
    }
    if (userType === 'employer' && !isEmployerPage(currentPage)) {
      return <EmployerDashboard onPageChange={handlePageChange} />;
    }

    // Handle profile-view for both user types
    if (currentPage === 'profile-view') {
      return <ProfileViewPage profileId={selectedProfileId} onBack={handleBackFromProfile} />;
    }

    // Handle feed for both user types
    if (currentPage === 'feed') {
      return <SocialFeedPage />;
    }

    if (userType === 'employer') {
      switch (currentPage) {
        case 'employer-dashboard':
          return <EmployerDashboard onPageChange={handlePageChange} />;
        case 'profile':
          return <ProfileSkillsPage />;
        case 'resume-search':
          return <ResumeSearchPage />;
        case 'smart-screen':
          return <SmartScreenPage />;
        case 'post-job':
          return <PostJobPage />;
        case 'bench':
          return <BenchPage />;
        case 'playground':
          return <PlaygroundPage />;
        case 'network':
          return <NetworkPage onViewProfile={handleViewProfile} />;
        case 'messages':
          return <MessagesPage />;
      }
    }


    switch (currentPage) {
      case 'jobs':
        return <JobsApplicationsPage onPageChange={handlePageChange} />;
      case 'profile':
        return <ProfileSkillsPage />;
      case 'skills':
        return <SkillsPage />;
      case 'learn':
        return <LearnPage />;
      case 'smart-push':
        return <SmartPushPage />;
      case 'network':
        return <NetworkPage onViewProfile={handleViewProfile} />;
      case 'messages':
        return <MessagesPage />;
      default:
        return <JobSeekerDashboard onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar 
        currentPage={currentPage}
        onPageChange={handlePageChange}
        userType={userType}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      {/* Header */}
      <Header 
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
      
      {/* Main Content */}
      <main className="pt-16 lg:pl-64">
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;