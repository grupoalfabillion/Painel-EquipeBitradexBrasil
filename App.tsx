import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Leads } from './components/Leads';
import { Content } from './components/Content';
import { VideoPlayer } from './components/VideoPlayer';
import { Profile } from './components/Profile';
import { UserProfile, AccessStatus } from './types';
import { api } from './services/mockApi';
import { LanguageProvider } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');
  
  // Theme State Management
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    if (user.access_status === AccessStatus.Inactive) {
      alert("Access Denied: Your account is inactive.");
      setCurrentUser(null);
      return;
    }
    setCurrentView('dashboard');
  };

  const handleLogout = async () => {
    await api.auth.signOut();
    setCurrentUser(null);
    setCurrentView('login');
  };

  const renderContent = () => {
    if (!currentUser) return <Auth onLogin={handleLogin} />;

    switch (currentView) {
      case 'dashboard':
        return <Dashboard user={currentUser} />;
      case 'leads':
        return <Leads user={currentUser} />;
      case 'content':
        return <Content user={currentUser} />;
      case 'apn-video':
        return <VideoPlayer />;
      case 'profile':
        return <Profile user={currentUser} />;
      default:
        return <Dashboard user={currentUser} />;
    }
  };

  return (
    <Layout
      currentUser={currentUser}
      currentView={currentView}
      onNavigate={setCurrentView}
      onLogout={handleLogout}
      theme={theme}
      toggleTheme={toggleTheme}
    >
      {renderContent()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;