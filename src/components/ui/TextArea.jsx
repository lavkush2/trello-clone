import React from 'react';

export const TextArea = ({ 
  placeholder,
  value,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  rows = 3,
  className = '',
  disabled = false,
  autoFocus = false,
  ...props 
}) => {
  const baseClasses = 'w-full p-3 border-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium transition-all duration-200';
  
  const classes = `${baseClasses} ${className}`;
  
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      rows={rows}
      disabled={disabled}
      autoFocus={autoFocus}
      className={classes}
      {...props}
    />
  );
};
