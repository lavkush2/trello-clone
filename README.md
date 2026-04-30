# Trello Clone

A modern, feature-rich Trello clone built with React, featuring drag-and-drop functionality, dark mode, search capabilities, and persistent storage.

## 🚀 Features

### Core Functionality
- **Drag & Drop**: Move cards between lists seamlessly
- **Real-time Search**: Filter cards across all lists instantly
- **Dark Mode**: Toggle between light and dark themes
- **Local Storage**: Persistent data across browser sessions
- **Label System**: Color-coded labels for task categorization

### Advanced Features
- **Inline Editing**: Click cards to edit in place
- **List Management**: Add, edit, and delete lists
- **Card Management**: Add, edit, and delete cards
- **Responsive Design**: Mobile-friendly interface
- **Professional UI/UX**: Smooth animations and hover effects

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **Zustand**: Lightweight state management
- **@dnd-kit**: Advanced drag-and-drop library
- **Tailwind CSS**: Utility-first CSS framework
- **LocalStorage**: Browser-based persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── TextArea.jsx
│   │   └── Label.jsx
│   ├── AddList.jsx      # List creation component
│   ├── AddTask.jsx      # Card creation component
│   ├── Board.jsx        # Main kanban board
│   ├── Card.jsx         # Individual card component
│   ├── Header.jsx       # App header with search
│   └── List.jsx         # List column component
├── constants/
│   └── labels.js        # Label configurations
├── hooks/
│   └── useLocalStorage.js # Custom hook for localStorage
├── store/
│   └── useStore.js      # Zustand store
├── utils/
│   └── helpers.js       # Utility functions
└── App.js               # Main app component
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd trello-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🎯 Usage Guide

### Basic Operations
1. **Add Cards**: Click "+ Add a card" in any list
2. **Edit Cards**: Click on any card to edit its content
3. **Move Cards**: Drag and drop cards between lists
4. **Add Labels**: Select labels when creating cards
5. **Search**: Use the search bar to filter cards

### Advanced Features
1. **Dark Mode**: Toggle using the 🌙/☀️ button in header
2. **List Management**: Click list title to edit, × to delete
3. **Card Management**: Hover over cards to see delete option
4. **Persistent Data**: All changes are saved automatically

## 🎨 UI Components

### Reusable Components
- **Button**: Configurable button with variants (primary, secondary, success, danger, ghost)
- **Input**: Styled input with focus states
- **TextArea**: Multi-line text input
- **Label**: Color-coded label component

### Custom Hooks
- **useLocalStorage**: Hook for localStorage operations
- **useStore**: Zustand store hook for state management

## 🔧 Development

### Available Scripts
```bash
npm start      # Start development server
npm test       # Run tests
npm run build  # Build for production
npm run eject  # Eject from Create React App
```

### Code Quality
- **ESLint**: Configured for React and modern JavaScript
- **Prettier**: Code formatting (optional)
- **Component Documentation**: JSDoc comments for all components
- **Clean Architecture**: Separation of concerns and reusable patterns

## 📦 Build & Deployment

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `build` folder.

### Deployment
The build folder can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing framework
- Zustand for state management
- @dnd-kit for drag-and-drop functionality
- Tailwind CSS for styling utilities
