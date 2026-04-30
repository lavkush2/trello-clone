import { useEffect } from 'react';
import useStore from '../store/useStore';

/**
 * Custom hook for handling keyboard shortcuts and hotkeys
 * Provides productivity shortcuts for power users
 */
export const useKeyboardShortcuts = () => {
  const {
    addList,
    setSearchTerm,
    toggleDarkMode,
    clearStorage,
    lists
  } = useStore();

  // Custom confirmation function to avoid ESLint restricted globals
  const showConfirmation = (message) => {
    // Create a simple confirmation using prompt instead of confirm
    const result = prompt(`${message}\n\nType 'DELETE' to confirm:`, '');
    return result === 'DELETE';
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input field
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      // Prevent default for our shortcuts
      const isModifierKey = e.ctrlKey || e.metaKey;
      
      // Ctrl/Cmd + N: Add new list
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        const listTitle = prompt('Enter list title:');
        if (listTitle?.trim()) {
          addList(listTitle.trim());
        }
      }

      // Ctrl/Cmd + F: Focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]');
        if (searchInput) {
          searchInput.focus();
        } else {
          // Toggle mobile search if desktop search not found
          const mobileSearchToggle = document.querySelector('button[title*="Toggle Search"]');
          if (mobileSearchToggle) {
            mobileSearchToggle.click();
            setTimeout(() => {
              const mobileSearch = document.querySelector('#mobile-search input');
              if (mobileSearch) mobileSearch.focus();
            }, 100);
          }
        }
      }

      // Ctrl/Cmd + D: Toggle dark mode
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        toggleDarkMode();
      }

      // Ctrl/Cmd + Shift + C: Clear all data
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        // Create custom confirmation dialog
        const shouldClear = showConfirmation('Are you sure you want to clear all data? This action cannot be undone.');
        if (shouldClear) {
          clearStorage();
        }
      }

      // Escape: Clear search
      if (e.key === 'Escape') {
        setSearchTerm('');
        // Close mobile search if open
        const mobileSearch = document.getElementById('mobile-search');
        if (mobileSearch && !mobileSearch.classList.contains('hidden')) {
          mobileSearch.classList.add('hidden');
        }
      }

      // Number keys 1-9: Focus on specific list
      if (e.key >= '1' && e.key <= '9' && !isModifierKey) {
        const listIndex = parseInt(e.key) - 1;
        if (lists[listIndex]) {
          const listElement = document.querySelector(`[data-list-id="${lists[listIndex].id}"]`);
          if (listElement) {
            listElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Add highlight effect
            listElement.classList.add('ring-4', 'ring-blue-400', 'ring-opacity-50');
            setTimeout(() => {
              listElement.classList.remove('ring-4', 'ring-blue-400', 'ring-opacity-50');
            }, 2000);
          }
        }
      }

      // Ctrl/Cmd + 0: Show all lists
      if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        const boardElement = document.querySelector('.board');
        if (boardElement) {
          boardElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      // Ctrl/Cmd + S: Save notification (visual feedback)
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        // Trigger save animation
        const saveStatus = document.querySelector('.animate-pulse');
        if (saveStatus) {
          saveStatus.classList.add('scale-150');
          setTimeout(() => {
            saveStatus.classList.remove('scale-150');
          }, 300);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [addList, setSearchTerm, toggleDarkMode, clearStorage, lists]);
};

export default useKeyboardShortcuts;
