import React, { useState } from 'react';
import useStore from '../store/useStore';
import { Button } from './ui/Button';
import { TextArea } from './ui/TextArea';
import { Label } from './ui/Label';
import { Priority } from './ui/Priority';
import { DateComponent } from './ui/Date';

/**
 * Card component for displaying and editing individual task cards
 */
const Card = ({ card, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(card.text);
  const [isHovered, setIsHovered] = useState(false);
  const darkMode = useStore((state) => state.darkMode);
  const toggleCardComplete = useStore((state) => state.toggleCardComplete);
  const updateCardPriority = useStore((state) => state.updateCardPriority);
  const updateCardDate = useStore((state) => state.updateCardDate);

  const handleSave = () => {
    if (editText.trim() && editText !== card.text) {
      onUpdate(card.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(card.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleToggleComplete = (e) => {
    e.stopPropagation();
    toggleCardComplete(card.listId, card.id);
  };

  const handlePriorityChange = (newPriority) => {
    updateCardPriority(card.listId, card.id, newPriority);
  };

  const handleDateChange = (newDate) => {
    updateCardDate(card.listId, card.id, newDate);
  };

  if (isEditing) {
    return (
      <div className={`card p-4 rounded-xl shadow-lg border-2 border-blue-500 transform transition-all duration-300 scale-105 ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <TextArea
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyPress={handleKeyPress}
          onBlur={handleSave}
          className={darkMode ? 'bg-gray-700 text-gray-100' : 'bg-white text-gray-800'}
          rows={3}
          placeholder="Enter card description..."
          autoFocus
        />
      </div>
    );
  }

  const cardClass = darkMode
    ? `card bg-gradient-to-br p-4 rounded-xl shadow-md hover:shadow-xl transform transition-all duration-300 cursor-pointer border hover:scale-105 relative overflow-hidden group ${
        card.completed 
          ? "from-green-900/80 to-green-800/80 border-green-600 hover:border-green-500" 
          : "from-gray-800 to-gray-700 border-gray-600 hover:border-blue-400"
      }`
    : `card bg-gradient-to-br p-4 rounded-xl shadow-md hover:shadow-xl transform transition-all duration-300 cursor-pointer border hover:scale-105 relative overflow-hidden group ${
        card.completed 
          ? "from-green-50 to-green-100 border-green-300 hover:border-green-400" 
          : "from-white to-gray-50 border-gray-200 hover:border-blue-300"
      }`;

  const textClass = darkMode 
    ? card.completed ? "text-green-100 line-through" : "text-gray-100"
    : card.completed ? "text-green-800 line-through" : "text-gray-800";
  const labelClass = darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div 
      className={`${cardClass} transform transition-all duration-300 hover:scale-[1.03] hover:shadow-xl active:scale-95`}
      onClick={() => setIsEditing(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-card-id={card.id}
    >
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/5 group-hover:to-purple-400/5 transition-all duration-300"></div>
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      
      <div className="relative z-10">
        {/* Label, Priority, and Date */}
        <div className="flex items-center justify-between mb-1.5 sm:mb-2">
          <div className="flex items-center space-x-2 flex-1 min-w-0">
            {card.label && (
              <div className="flex-shrink-0">
                <Label label={card.label} />
              </div>
            )}
            <div className="flex-shrink-0">
              <Priority 
                priority={card.priority || 'low'} 
                onPriorityChange={isHovered ? handlePriorityChange : null}
                size="small"
              />
            </div>
          </div>
          <div className="flex-shrink-0">
            <DateComponent 
              date={card.date} 
              onDateChange={handleDateChange}
              size="small"
            />
          </div>
        </div>
        
        <p className={`${textClass} text-xs sm:text-sm font-medium leading-relaxed mb-2 sm:mb-3 line-clamp-3`}>
          {card.text}
        </p>
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <div className={`w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full animate-pulse ${
              card.completed ? 'bg-green-400' : 'bg-blue-400'
            }`}></div>
            <span className={`text-xs font-medium ${labelClass}`}>
              {card.completed ? 'Completed' : 'Task'}
            </span>
          </div>
          
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            {/* Complete/Incomplete Toggle */}
            <button 
              onClick={handleToggleComplete}
              className={`text-xs sm:text-sm font-medium transition-all duration-200 transform hover:scale-110 ${
                card.completed
                  ? darkMode 
                    ? 'text-green-400 hover:text-green-300' 
                    : 'text-green-600 hover:text-green-500'
                  : darkMode 
                    ? 'text-gray-400 hover:text-green-400' 
                    : 'text-gray-500 hover:text-green-600'
              } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
              title={card.completed ? "Mark as incomplete" : "Mark as complete"}
            >
              {card.completed ? '✓' : '○'}
            </button>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className={`text-xs sm:text-sm font-bold transition-all duration-200 transform hover:scale-125 ${
                darkMode ? 'text-gray-500 hover:text-red-400' : 'text-gray-400 hover:text-red-500'
              } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
              title="Delete card"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
