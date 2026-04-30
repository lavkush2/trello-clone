import React from 'react';
import { LABELS } from '../../constants/labels';

export const Label = ({ label, onClick, isSelected = false, className = '' }) => {
  if (!label || !LABELS[label]) return null;
  
  const labelConfig = LABELS[label];
  const baseClasses = 'px-2 py-1 text-xs font-semibold text-white rounded-full transition-all duration-200 transform hover:scale-105 cursor-pointer';
  const selectedClasses = isSelected ? 'ring-2 ring-offset-2 ring-blue-400' : '';
  
  const classes = `${baseClasses} ${labelConfig.color} ${selectedClasses} ${className}`;
  
  return (
    <span 
      className={classes}
      onClick={onClick}
      title={labelConfig.name}
    >
      {labelConfig.name}
    </span>
  );
};
