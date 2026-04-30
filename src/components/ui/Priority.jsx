import React from 'react';

/**
 * Priority badge component for displaying and managing card priorities
 */
export const Priority = ({ priority, onPriorityChange, size = 'small', showLabel = false }) => {
  const priorityConfig = {
    low: {
      color: 'bg-gray-500',
      hoverColor: 'hover:bg-gray-600',
      textColor: 'text-gray-600',
      icon: '🔹',
      label: 'Low'
    },
    medium: {
      color: 'bg-yellow-500',
      hoverColor: 'hover:bg-yellow-600',
      textColor: 'text-yellow-600',
      icon: '🔸',
      label: 'Medium'
    },
    high: {
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600',
      textColor: 'text-red-600',
      icon: '🔺',
      label: 'High'
    }
  };

  const config = priorityConfig[priority] || priorityConfig.low;

  if (onPriorityChange) {
    // Interactive priority selector
    return (
      <div className="flex items-center space-x-1">
        {Object.entries(priorityConfig).map(([key, pConfig]) => (
          <button
            key={key}
            onClick={() => onPriorityChange(key)}
            className={`
              ${size === 'small' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-sm'}
              ${key === priority ? pConfig.color : 'bg-gray-300'}
              ${key === priority ? pConfig.hoverColor : 'hover:bg-gray-400'}
              ${key === priority ? 'text-white' : 'text-gray-600'}
              rounded-full font-medium transition-all duration-200 transform hover:scale-110
            `}
            title={`Set priority to ${pConfig.label}`}
          >
            {pConfig.icon}
          </button>
        ))}
        {showLabel && (
          <span className={`text-xs font-medium ${config.textColor} ml-1`}>
            {config.label}
          </span>
        )}
      </div>
    );
  }

  // Display-only priority badge
  return (
    <div className="flex items-center space-x-1">
      <span className={`
        ${size === 'small' ? 'px-1.5 py-0.5' : 'px-2 py-1'}
        ${config.color} 
        ${config.hoverColor}
        text-white rounded-full font-medium
        ${size === 'small' ? 'text-xs' : 'text-sm'}
        transition-all duration-200
      `}>
        {config.icon}
      </span>
      {showLabel && (
        <span className={`text-xs font-medium ${config.textColor}`}>
          {config.label}
        </span>
      )}
    </div>
  );
};

export default Priority;
