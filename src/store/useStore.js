import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_DATA, LABELS } from '../constants/labels';
import { generateId, triggerSaveEvent } from '../utils/helpers';

const initialLists = INITIAL_DATA;

const useStore = create(
  persist(
    (set) => ({
      lists: initialLists,
      darkMode: false,
      searchTerm: '',
      labels: Object.keys(LABELS),

      addCard: (listId, cardText, label = null, priority = 'low') => set((state) => {
        const newLists = state.lists.map(list => 
          list.id === listId 
            ? { ...list, cards: [...list.cards, { id: generateId(), text: cardText, label, completed: false, priority, createdAt: new Date().toISOString() }] }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      addList: (listTitle) => set((state) => {
        const newLists = [...state.lists, { 
          id: generateId(), 
          title: listTitle, 
          cards: [] 
        }];
        triggerSaveEvent();
        return { lists: newLists };
      }),

      deleteCard: (listId, cardId) => set((state) => {
        const newLists = state.lists.map(list =>
          list.id === listId
            ? { ...list, cards: list.cards.filter(card => card.id !== cardId) }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      moveCard: (cardId, sourceListId, targetListId) => set((state) => {
        let cardToMove = null;
        const updatedLists = state.lists.map(list => {
          if (list.id === sourceListId) {
            const card = list.cards.find(c => c.id === cardId);
            cardToMove = card;
            return {
              ...list,
              cards: list.cards.filter(c => c.id !== cardId)
            };
          }
          if (list.id === targetListId && cardToMove) {
            return {
              ...list,
              cards: [...list.cards, cardToMove]
            };
          }
          return list;
        });
        triggerSaveEvent();
        return { lists: updatedLists };
      }),

      updateCard: (listId, cardId, newText) => set((state) => {
        const newLists = state.lists.map(list =>
          list.id === listId
            ? {
                ...list,
                cards: list.cards.map(card =>
                  card.id === cardId
                    ? { ...card, text: newText }
                    : card
                )
              }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      deleteList: (listId) => set((state) => {
        const newLists = state.lists.filter(list => list.id !== listId);
        triggerSaveEvent();
        return { lists: newLists };
      }),

      updateListTitle: (listId, newTitle) => set((state) => {
        const newLists = state.lists.map(list =>
          list.id === listId
            ? { ...list, title: newTitle }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      toggleDarkMode: () => set((state) => {
        triggerSaveEvent();
        return { darkMode: !state.darkMode };
      }),

      setSearchTerm: (term) => set({ searchTerm: term }),

      addLabelToCard: (listId, cardId, label) => set((state) => {
        const newLists = state.lists.map(list =>
          list.id === listId
            ? {
                ...list,
                cards: list.cards.map(card =>
                  card.id === cardId
                    ? { ...card, label }
                    : card
                )
              }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      toggleCardComplete: (listId, cardId) => set((state) => {
        const newLists = state.lists.map(list =>
          list.id === listId
            ? {
                ...list,
                cards: list.cards.map(card =>
                  card.id === cardId
                    ? { ...card, completed: !card.completed }
                    : card
                )
              }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      updateCardPriority: (listId, cardId, priority) => set((state) => {
        const newLists = state.lists.map(list =>
          list.id === listId
            ? {
                ...list,
                cards: list.cards.map(card =>
                  card.id === cardId
                    ? { ...card, priority }
                    : card
                )
              }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      updateCardDate: (listId, cardId, date) => set((state) => {
        const newLists = state.lists.map(list =>
          list.id === listId
            ? {
                ...list,
                cards: list.cards.map(card =>
                  card.id === cardId
                    ? { ...card, date }
                    : card
                )
              }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      sortCardsByPriority: (listId, sortBy = 'priority') => set((state) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        const newLists = state.lists.map(list =>
          list.id === listId
            ? {
                ...list,
                cards: [...list.cards].sort((a, b) => {
                  if (sortBy === 'priority') {
                    return priorityOrder[a.priority] - priorityOrder[b.priority];
                  } else if (sortBy === 'name') {
                    return a.text.localeCompare(b.text);
                  }
                  return 0;
                })
              }
            : list
        );
        triggerSaveEvent();
        return { lists: newLists };
      }),

      clearStorage: () => set((state) => {
        triggerSaveEvent();
        return { lists: initialLists };
      })
    }),
    {
      name: 'trello-clone-storage',
      storage: typeof window !== 'undefined' ? localStorage : undefined,
      partialize: (state) => ({ lists: state.lists, darkMode: state.darkMode, labels: state.labels }),
      onRehydrateStorage: () => (state) => {
        console.log('Rehydrating state from localStorage');
        return state;
      }
    }
  )
);

export default useStore;
