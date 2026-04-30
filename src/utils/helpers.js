export const generateId = () => Date.now().toString();

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

export const filterCardsBySearch = (lists, searchTerm) => {
  if (!searchTerm.trim()) return lists;
  
  return lists.map(list => ({
    ...list,
    cards: list.cards.filter(card => 
      card.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(list => list.cards.length > 0);
};

export const triggerSaveEvent = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('trello-save'));
  }
};
