import React, { useState } from 'react';

/**
 * Date component for displaying and managing card dates
 */
export const DateComponent = ({ date, onDateChange, size = 'small', showLabel = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editDate, setEditDate] = useState(date || '');

  const handleDateChange = (newDate) => {
    if (newDate) {
      onDateChange(newDate);
      setIsEditing(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // Reset time to compare dates only
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    const compareToday = new Date(today);
    compareToday.setHours(0, 0, 0, 0);
    const compareTomorrow = new Date(tomorrow);
    compareTomorrow.setHours(0, 0, 0, 0);
    const compareYesterday = new Date(yesterday);
    compareYesterday.setHours(0, 0, 0, 0);

    if (compareDate.getTime() === compareToday.getTime()) {
      return 'Today';
    } else if (compareDate.getTime() === compareTomorrow.getTime()) {
      return 'Tomorrow';
    } else if (compareDate.getTime() === compareYesterday.getTime()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const getDateColor = (dateString) => {
    if (!dateString) return 'text-gray-500';
    
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    
    const diffTime = compareDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'text-red-500'; // Overdue
    if (diffDays === 0) return 'text-orange-500'; // Due today
    if (diffDays === 1) return 'text-yellow-500'; // Due tomorrow
    if (diffDays <= 3) return 'text-blue-500'; // Due soon
    return 'text-gray-500'; // Far future
  };

  if (isEditing) {
    return (
      <div className="flex items-center space-x-1">
        <input
          type="date"
          value={editDate}
          onChange={(e) => setEditDate(e.target.value)}
          onBlur={() => handleDateChange(editDate)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleDateChange(editDate);
            }
            if (e.key === 'Escape') {
              setIsEditing(false);
              setEditDate(date || '');
            }
          }}
          className={`
            ${size === 'small' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-sm'}
            border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500
            dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100
          `}
          autoFocus
        />
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-1">
      {date ? (
        <button
          onClick={() => setIsEditing(true)}
          className={`
            ${size === 'small' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-sm'}
            ${getDateColor(date)}
            hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200
            flex items-center space-x-1
          `}
          title={`Due: ${formatDate(date)} (Click to change)`}
        >
          <span>📅</span>
          <span>{formatDate(date)}</span>
        </button>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className={`
            ${size === 'small' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-sm'}
            text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300
            hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors duration-200
            flex items-center space-x-1
          `}
          title="Add due date"
        >
          <span>📅</span>
          {showLabel && <span>Add date</span>}
        </button>
      )}
    </div>
  );
};

export default DateComponent;
