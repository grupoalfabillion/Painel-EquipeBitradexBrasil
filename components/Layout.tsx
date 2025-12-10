import React, { useState } from 'react';
import { UserProfile } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: UserProfile | null;
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentUser, 
  currentView, 
  onNavigate, 
  onLogout,
  theme,
  toggleTheme
}) => {
  const { t, language, setLanguage } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (view: string) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  // If not logged in, wrap children in the theme-aware container but don't show nav
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 relative">
        <div className="absolute top-4 right-4 z-50 flex gap-2">
           <div className="flex bg-white dark:bg-gray-900 rounded-lg p-1 border border-gray-200 dark:border-gray-800 shadow-sm">
             {(['en', 'pt', 'es'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2 py-1 text-xs font-bold rounded ${language === lang ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
                >
                  {lang.toUpperCase()}
                </button>
             ))}
           </div>
           {/* Theme Toggle for Auth Page */}
           <button 
             onClick={toggleTheme}
             className="p-2 rounded-full text-gray-500 hover:text-cyan-600 dark:text-gray-400 dark:hover:text-cyan-400 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm"
           >
             {theme === 'dark' ? '☀️' : '🌙'}
           </button>
        </div>
        {children}
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: t.nav.dashboard },
    { id: 'leads', label: t.nav.leads },
    { id: 'content', label: t.nav.content },
    { id: 'apn-video', label: t.nav.video },
    { id: 'profile', label: t.nav.profile },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans selection:bg-cyan-500 selection:text-white dark:selection:text-black transition-colors duration-300">
      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('dashboard')}>
              <div className="w-8 h-8 rounded bg-gradient-to-tr from-cyan-600 to-cyan-400 flex items-center justify-center shadow-glow">
                <span className="text-white dark:text-black font-bold text-xl">B</span>
              </div>
              <span className="font-bold text-xl tracking-wider text-gray-900 dark:text-white">BITRADEX</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      currentView === item.id
                        ? 'text-cyan-600 dark:text-cyan-400 bg-gray-100 dark:bg-gray-800 dark:shadow-glow'
                        : 'text-gray-600 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side Actions (Desktop) */}
            <div className="hidden lg:flex items-center gap-4">
               {/* Language Switcher */}
               <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                 {(['en', 'pt', 'es'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-2 py-1 text-xs font-bold rounded transition-colors ${language === lang ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
                    >
                      {lang.toUpperCase()}
                    </button>
                 ))}
               </div>

               {/* Theme Toggle */}
               <button 
                 onClick={toggleTheme}
                 className="p-2 rounded-full text-gray-500 hover:text-cyan-600 dark:text-gray-400 dark:hover:text-cyan-400 bg-gray-100 dark:bg-gray-800 transition-colors"
                 title="Toggle Theme"
               >
                 {theme === 'dark' ? (
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                 ) : (
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                 )}
               </button>

               <div className="h-6 w-px bg-gray-300 dark:bg-gray-700 mx-2"></div>

               <div className="flex flex-col items-end">
                 <span className="text-sm font-semibold text-gray-900 dark:text-white">{currentUser.full_name}</span>
                 <span className="text-xs text-cyan-600 dark:text-cyan-500">{currentUser.access_status}</span>
               </div>
               <button 
                 onClick={onLogout}
                 className="bg-gray-200 dark:bg-gray-800 hover:bg-red-100 dark:hover:bg-red-900/30 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 p-2 rounded-full transition-colors"
                 title="Logout"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
               </button>
            </div>
            
            {/* Mobile menu button */}
            <div className="-mr-2 flex lg:hidden items-center gap-2">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white p-2 focus:outline-none"
              >
                {isMobileMenuOpen ? (
                   <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                   <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-xl absolute w-full z-40">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    currentView === item.id
                      ? 'text-white bg-cyan-600'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="border-t border-gray-200 dark:border-gray-800 my-4 pt-4">
                 <div className="flex items-center justify-between px-2 mb-4">
                    <span className="text-gray-900 dark:text-white font-semibold">{currentUser.full_name}</span>
                    <span className="text-xs px-2 py-1 rounded bg-cyan-100 dark:bg-cyan-900 text-cyan-700 dark:text-cyan-300">{currentUser.access_status}</span>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 mb-4">
                   <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 justify-center">
                     {(['en', 'pt', 'es'] as const).map((lang) => (
                        <button
                          key={lang}
                          onClick={() => setLanguage(lang)}
                          className={`flex-1 px-2 py-2 text-xs font-bold rounded transition-colors ${language === lang ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
                        >
                          {lang.toUpperCase()}
                        </button>
                     ))}
                   </div>
                   
                   <button 
                     onClick={toggleTheme}
                     className="flex items-center justify-center gap-2 p-2 rounded-lg text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800"
                   >
                     {theme === 'dark' ? (
                       <><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg> Light Mode</>
                     ) : (
                       <><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg> Dark Mode</>
                     )}
                   </button>
                 </div>

                 <button 
                    onClick={onLogout}
                    className="w-full flex items-center justify-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 py-3 rounded-lg font-medium hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    {t.nav.logout}
                 </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-colors duration-300">
        {children}
      </main>
    </div>
  );
};