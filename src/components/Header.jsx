import React, { useState, useEffect } from 'react';
import useStore from '../store/useStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

/**
 * Header component with search, dark mode toggle, and save status
 */
const Header = () => {
  const [saveStatus, setSaveStatus] = useState('saved');
  const { darkMode, toggleDarkMode, setSearchTerm, searchTerm } = useStore();

  useEffect(() => {
    // Listen for storage changes
    const handleStorageChange = () => {
      setSaveStatus('saving');
      setTimeout(() => setSaveStatus('saved'), 500);
    };

    // Listen for custom save events
    const handleSaveEvent = () => {
      setSaveStatus('saving');
      setTimeout(() => setSaveStatus('saved'), 300);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('trello-save', handleSaveEvent);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('trello-save', handleSaveEvent);
    };
  }, []);

  const getStatusColor = () => {
    switch (saveStatus) {
      case 'saving':
        return 'bg-yellow-400';
      case 'saved':
        return 'bg-green-400';
      default:
        return 'bg-gray-400';
    }
  };

  const getStatusText = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Saving...';
      case 'saved':
        return 'Saved';
      default:
        return 'Ready';
    }
  };

  const headerClass = darkMode 
    ? "bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 text-white p-6 shadow-2xl relative overflow-hidden"
    : "bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 text-white p-6 shadow-2xl relative overflow-hidden";

  const bgDecorationClass = darkMode
    ? "bg-gradient-to-r from-gray-900/50 to-gray-800/50"
    : "bg-gradient-to-r from-blue-700/50 to-purple-700/50";

  const searchInputClass = "px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200 w-64";

  return (
    <header className={headerClass}>
      {/* Animated background decoration */}
      <div className={`absolute inset-0 ${bgDecorationClass} animate-pulse`}></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
      
      <div className="container mx-auto relative z-10 px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <span className="text-xl sm:text-2xl font-bold">📋</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Trello Clone</h1>
              <p className="text-blue-100 text-xs sm:text-sm font-medium mt-1 hidden sm:block">Manage your tasks efficiently</p>
            </div>
          </div>
          
          {/* Controls */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search Bar - Desktop */}
            <div className="hidden lg:block">
              <Input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={searchInputClass}
              />
            </div>

            {/* Mobile Search Toggle */}
            <button
              onClick={() => {
                const mobileSearch = document.getElementById('mobile-search');
                if (mobileSearch) {
                  mobileSearch.classList.toggle('hidden');
                  if (!mobileSearch.classList.contains('hidden')) {
                    mobileSearch.querySelector('input').focus();
                  }
                }
              }}
              className="lg:hidden bg-white/20 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/30 hover:bg-white/30 transition-all duration-200 text-white"
              title="Toggle Search"
            >
              <span className="text-lg">🔍</span>
            </button>

            {/* Dark Mode Toggle */}
            <Button
              onClick={toggleDarkMode}
              variant="ghost"
              size="small"
              className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 text-white"
              title={darkMode ? "Light Mode" : "Dark Mode"}
            >
              <span className="text-base sm:text-lg">{darkMode ? '🌙' : '☀️'}</span>
            </Button>

            {/* Save Status - Desktop */}
            <div className="hidden sm:flex items-center space-x-2">
              <div className={`w-2 h-2 ${getStatusColor()} rounded-full animate-pulse`}></div>
              <span className="text-xs sm:text-sm font-medium text-white/90">{getStatusText()}</span>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div id="mobile-search" className="hidden lg:hidden mt-4">
          <Input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
