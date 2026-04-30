import React, { useState } from 'react';
import useStore from '../store/useStore';
import Card from './Card';
import AddTask from './AddTask';
import { Button } from './ui/Button';

/**
 * List component for managing a single kanban column with cards
 */

const List = ({ list }) => {
  const addCard = useStore((state) => state.addCard);
  const deleteCard = useStore((state) => state.deleteCard);
  const updateCard = useStore((state) => state.updateCard);
  const deleteList = useStore((state) => state.deleteList);
  const sortCardsByPriority = useStore((state) => state.sortCardsByPriority);
  const updateListTitle = useStore((state) => state.updateListTitle);
  const darkMode = useStore((state) => state.darkMode);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(list.title);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddCard = (cardText) => {
    if (cardText.trim()) {
      addCard(list.id, cardText);
      setIsAddingCard(false);
    }
  };

  const handleDeleteCard = (cardId) => {
    deleteCard(list.id, cardId);
  };

  const handleDeleteList = () => {
    if (window.confirm(`Are you sure you want to delete the "${list.title}" list?`)) {
      deleteList(list.id);
    }
  };

  const handleSaveTitle = () => {
    if (editTitle.trim() && editTitle !== list.title) {
      updateListTitle(list.id, editTitle);
      setIsEditingTitle(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(list.title);
    setIsEditingTitle(false);
  };

  const getCardCountColor = () => {
    const count = list.cards.length;
    if (count === 0) return darkMode ? 'bg-gray-600' : 'bg-gray-400';
    if (count <= 3) return 'bg-green-400';
    if (count <= 6) return 'bg-yellow-400';
    return 'bg-red-400';
  };

  const listClass = darkMode
    ? "list bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-3 sm:p-4 w-72 sm:w-80 min-h-[400px] sm:min-h-[500px] max-h-[70vh] sm:max-h-[80vh] flex flex-col transform transition-all duration-300 hover:shadow-2xl border border-gray-600 hover:border-gray-500 relative overflow-hidden group"
    : "list bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-3 sm:p-4 w-72 sm:w-80 min-h-[400px] sm:min-h-[500px] max-h-[70vh] sm:max-h-[80vh] flex flex-col transform transition-all duration-300 hover:shadow-2xl border border-gray-300 hover:border-gray-400 relative overflow-hidden group";

  const bgDecorationClass = darkMode
    ? "from-blue-600/5 to-purple-600/5"
    : "from-blue-400/5 to-purple-400/5";

  const borderClass = darkMode
    ? "border-gray-600 hover:border-gray-500"
    : "border-gray-300 hover:border-gray-400";

  const scrollbarClass = darkMode
    ? "scrollbar-thumb-gray-600 scrollbar-track-gray-700 hover:scrollbar-thumb-gray-500"
    : "scrollbar-thumb-gray-400 scrollbar-track-gray-200 hover:scrollbar-thumb-gray-500";

  return (
    <div 
      className={listClass}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background decoration */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bgDecorationClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
      
      {/* Header */}
      <div className={`relative z-10 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3 sm:mb-4 pb-2 sm:pb-3 border-b ${borderClass}`}>
        <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
          {isEditingTitle ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleSaveTitle}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSaveTitle();
                }
                if (e.key === 'Escape') {
                  handleCancelEdit();
                }
              }}
              className={`font-bold ${darkMode ? 'text-gray-100 bg-gray-700 border-blue-400' : 'text-gray-800 bg-white border-blue-400'} border-2 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 flex-1`}
              autoFocus
            />
          ) : (
            <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
              <h3 
                className={`font-bold cursor-pointer transition-colors duration-200 text-base sm:text-lg truncate ${
                  darkMode ? 'text-gray-100 hover:text-blue-400' : 'text-gray-800 hover:text-blue-600'
                }`}
                onClick={() => setIsEditingTitle(true)}
                title={list.title}
              >
                {list.title}
              </h3>
              <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
                <div className={`w-2 h-2 ${getCardCountColor()} rounded-full animate-pulse`}></div>
                <span className={`text-xs font-semibold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full ${
                  darkMode ? 'text-gray-300 bg-gray-600' : 'text-gray-600 bg-gray-300'
                }`}>
                  {list.cards.length}
                </span>
              </div>
            </div>
          )}
          <button 
            onClick={handleDeleteList}
            className={`text-base sm:text-lg font-bold transition-all duration-200 transform hover:scale-125 flex-shrink-0 ${
              darkMode ? 'text-gray-500 hover:text-red-400' : 'text-gray-400 hover:text-red-500'
            } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
            title="Delete list"
          >
            ×
          </button>
        </div>
        
        {/* Sort Controls */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          <Button
            onClick={() => sortCardsByPriority(list.id, 'priority')}
            variant="ghost"
            size="small"
            className={`text-xs px-2 py-1 ${
              darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'
            }`}
            title="Sort by priority"
          >
            🔺
          </Button>
          <Button
            onClick={() => sortCardsByPriority(list.id, 'name')}
            variant="ghost"
            size="small"
            className={`text-xs px-2 py-1 ${
              darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'
            }`}
            title="Sort by name"
          >
            🔤
          </Button>
        </div>
      </div>

      {/* Cards Container - Scrollable */}
      <div className={`relative z-10 flex-1 overflow-y-auto scrollbar-thin ${scrollbarClass} transition-all duration-200`}>
        <div className="space-y-3 pb-3">
          {list.cards.map((card) => (
            <Card 
              key={card.id} 
              card={{...card, listId: list.id}} 
              onDelete={() => handleDeleteCard(card.id)}
              onUpdate={updateCard}
            />
          ))}
        </div>
      </div>

      {/* Add Card Section */}
      <div className={`relative z-10 mt-3 pt-3 border-t ${borderClass}`}>
        {isAddingCard ? (
          <AddTask 
            onAdd={handleAddCard}
            onCancel={() => setIsAddingCard(false)}
          />
        ) : (
          <button 
            className={`w-full text-sm font-medium text-left p-3 rounded-lg transition-all duration-200 transform hover:scale-105 border-2 border-transparent flex items-center space-x-2 group ${
              darkMode 
                ? 'text-gray-300 hover:text-gray-100 hover:bg-gray-600/50 hover:border-gray-500' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50 hover:border-gray-300'
            }`}
            onClick={() => setIsAddingCard(true)}
          >
            <span className="text-xl">+</span>
            <span>Add a card</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default List;
