import React from 'react';
import Header from './components/Header';
import Board from './components/Board';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

function App() {
  // Enable keyboard shortcuts for power users
  useKeyboardShortcuts();

  return (
    <div className="App">
      <Header />
      <Board />
    </div>
  );
}

export default App;
