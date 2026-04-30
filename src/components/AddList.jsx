import React, { useState } from 'react';
import useStore from '../store/useStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

/**
 * AddList component for creating new task lists
 */
const AddList = ({ onAdd }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [listTitle, setListTitle] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const darkMode = useStore((state) => state.darkMode);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (listTitle.trim()) {
      onAdd(listTitle.trim());
      setListTitle('');
      setIsAdding(false);
    }
  };

  const handleCancel = () => {
    setListTitle('');
    setIsAdding(false);
  };

  if (isAdding) {
    return (
      <div className={`list rounded-2xl p-4 w-80 border-2 border-blue-400 shadow-lg transform transition-all duration-300 scale-105 animate-in ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            type="text"
            value={listTitle}
            onChange={(e) => setListTitle(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Enter list title..."
            className={`text-sm font-bold ${
              darkMode 
                ? 'bg-gray-700 text-gray-100 border-gray-600 focus:border-blue-400' 
                : isFocused 
                  ? 'border-blue-400 bg-blue-50' 
                  : 'border-gray-300 bg-white'
            }`}
            autoFocus
          />
          <div className="flex space-x-2">
            <Button type="submit" variant="success" size="medium">
              Add list
            </Button>
            <Button 
              type="button" 
              variant={darkMode ? 'ghost' : 'secondary'} 
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    );
  }

  const buttonClass = darkMode
    ? "list bg-gradient-to-br from-gray-700 to-gray-600 rounded-2xl p-3 sm:p-4 w-72 sm:w-80 text-gray-300 hover:text-gray-100 hover:from-gray-600 hover:to-gray-500 transition-all duration-300 min-h-[400px] sm:min-h-[500px] flex items-center justify-center border-2 border-transparent hover:border-gray-400 transform hover:scale-105 hover:shadow-xl group relative overflow-hidden"
    : "list bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl p-3 sm:p-4 w-72 sm:w-80 text-gray-600 hover:text-gray-900 hover:from-gray-300 hover:to-gray-400 transition-all duration-300 min-h-[400px] sm:min-h-[500px] flex items-center justify-center border-2 border-transparent hover:border-gray-400 transform hover:scale-105 hover:shadow-xl group relative overflow-hidden";

  return (
    <button
      onClick={() => setIsAdding(true)}
      className={buttonClass}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/10 group-hover:to-purple-400/10 transition-all duration-300"></div>
      
      <div className="relative z-10 flex flex-col items-center space-y-2">
        <span className="text-4xl font-bold transform transition-transform duration-300 group-hover:scale-125">+</span>
        <span className="text-sm font-medium">Add another list</span>
      </div>
    </button>
  );
};

export default AddList;
