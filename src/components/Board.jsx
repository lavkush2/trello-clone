import React from 'react';
import List from './List';
import AddList from './AddList';
import useStore from '../store/useStore';
import { filterCardsBySearch } from '../utils/helpers';

/**
 * Board component that manages the main kanban board with lists and cards
 */
const Board = () => {
  const lists = useStore((state) => state.lists);
  const addList = useStore((state) => state.addList);
  const moveCard = useStore((state) => state.moveCard);
  const darkMode = useStore((state) => state.darkMode);
  const searchTerm = useStore((state) => state.searchTerm);

  // Filter lists based on search term using helper function
  const filteredLists = filterCardsBySearch(lists, searchTerm);

  const boardClass = darkMode
    ? "board min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 relative overflow-hidden"
    : "board min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-6 relative overflow-hidden";

  const bgDecorationClass = darkMode
    ? "bg-gradient-to-r from-gray-800/20 via-transparent to-gray-700/20"
    : "bg-gradient-to-r from-blue-100/20 via-transparent to-purple-100/20";

  const blurDecorationClass1 = darkMode
    ? "bg-blue-900/10"
    : "bg-blue-200/10";

  const blurDecorationClass2 = darkMode
    ? "bg-purple-900/10"
    : "bg-purple-200/10";

  const scrollbarClass = darkMode
    ? "scrollbar-thumb-gray-600 scrollbar-track-gray-800 hover:scrollbar-thumb-gray-500"
    : "scrollbar-thumb-gray-400 scrollbar-track-gray-200 hover:scrollbar-thumb-gray-500";

  return (
    <div className={boardClass}>
      {/* Background decorations */}
      <div className={`absolute inset-0 ${bgDecorationClass}`}></div>
      <div className={`absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 ${blurDecorationClass1} rounded-full blur-3xl`}></div>
      <div className={`absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 ${blurDecorationClass2} rounded-full blur-3xl`}></div>
      
      <div className="relative z-10 px-4 sm:px-6">
        {searchTerm && (
          <div className="mb-3 sm:mb-4 text-center">
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-xs sm:text-sm`}>
              Found {filteredLists.reduce((acc, list) => acc + list.cards.length, 0)} cards matching "{searchTerm}"
            </p>
          </div>
        )}
        
        <div className={`flex gap-3 sm:gap-6 overflow-x-auto pb-4 sm:pb-6 scrollbar-thin ${scrollbarClass}`}>
          {filteredLists.map((list) => (
            <List key={list.id} list={list} />
          ))}
          <AddList onAdd={addList} />
        </div>

        {searchTerm && filteredLists.length === 0 && (
          <div className="text-center py-16 sm:py-20">
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} text-sm sm:text-lg`}>
              No cards found matching "{searchTerm}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Board;
