import React, { useState, useEffect, useRef } from 'react';
import useStore from '../store/useStore';
import { Button } from './ui/Button';
import { TextArea } from './ui/TextArea';
import { Label } from './ui/Label';

/**
 * AddTask component for creating new cards with optional labels
 */
const AddTask = ({ onAdd, onCancel }) => {
  const [taskText, setTaskText] = useState('');
  const [selectedLabel, setSelectedLabel] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef(null);
  const darkMode = useStore((state) => state.darkMode);
  const labels = useStore((state) => state.labels);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
      setIsFocused(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAdd(taskText.trim(), selectedLabel || null);
      setTaskText('');
      setSelectedLabel('');
    }
  };

  const handleCancel = () => {
    setTaskText('');
    setSelectedLabel('');
    onCancel();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const containerClass = darkMode
    ? "bg-gray-800 rounded-xl p-3 sm:p-4 shadow-lg border-2 border-blue-400 transform transition-all duration-300 scale-105 animate-in"
    : "bg-white rounded-xl p-3 sm:p-4 shadow-lg border-2 border-blue-400 transform transition-all duration-300 scale-105 animate-in";

  const textareaClass = darkMode 
    ? 'bg-gray-700 text-gray-100 border-gray-600 focus:border-blue-400' 
    : isFocused 
      ? 'border-blue-400 bg-blue-50' 
      : 'border-gray-300 bg-white';

  return (
    <div className={containerClass}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <TextArea
          ref={textareaRef}
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Enter a title for this card..."
          className={textareaClass}
          rows={3}
          autoFocus
        />
        
        {/* Label Selection */}
        <div className="flex flex-wrap gap-2">
          {labels.map((label) => (
            <Label
              key={label}
              label={label}
              isSelected={selectedLabel === label}
              onClick={() => setSelectedLabel(selectedLabel === label ? '' : label)}
            />
          ))}
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 sm:space-x-2">
          <Button type="submit" variant="primary" size="medium" className="w-full sm:w-auto">
            Add card
          </Button>
          <Button 
            type="button" 
            variant={darkMode ? 'ghost' : 'secondary'} 
            onClick={handleCancel}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
