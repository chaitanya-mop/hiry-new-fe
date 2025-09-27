import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType, JobSeekerProfile, EmployerProfile } from '../types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for existing session on app load
    const savedUser = localStorage.getItem('lnk_current_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        // Clear invalid session data
        localStorage.removeItem('lnk_current_user');
        setUser(null);
        setIsAuthenticated(false);
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem('lnk_users') || '[]');
      const foundUser = users.find((u: User) => u.email === email && u.password === password);
      
      if (foundUser) {
        // Update last login
        foundUser.lastLogin = new Date().toISOString();
        
        // Update users array
        const updatedUsers = users.map((u: User) => u.id === foundUser.id ? foundUser : u);
        localStorage.setItem('lnk_users', JSON.stringify(updatedUsers));
        
        // Set current user
        localStorage.setItem('lnk_current_user', JSON.stringify(foundUser));
        setUser(foundUser);
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const signup = async (userData: Partial<User>): Promise<boolean> => {
    try {
      const users = JSON.parse(localStorage.getItem('lnk_users') || '[]');
      
      // Check if email already exists
      if (users.some((u: User) => u.email === userData.email)) {
        return false;
      }

      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email!,
        password: userData.password!,
        userType: userData.userType!,
        profile: userData.profile!,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('lnk_users', JSON.stringify(users));
      localStorage.setItem('lnk_current_user', JSON.stringify(newUser));
      
      setUser(newUser);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('lnk_current_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = (profileData: Partial<JobSeekerProfile | EmployerProfile>) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      profile: { ...user.profile, ...profileData }
    };

    // Update in localStorage
    const users = JSON.parse(localStorage.getItem('hiry_users') || '[]');
    const updatedUsers = users.map((u: User) => u.id === user.id ? updatedUser : u);
    localStorage.setItem('hiry_users', JSON.stringify(updatedUsers));
    localStorage.setItem('hiry_current_user', JSON.stringify(updatedUser));
    
    setUser(updatedUser);
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};