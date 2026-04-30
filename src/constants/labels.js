export const LABELS = {
  bug: { color: 'bg-red-500', name: 'Bug' },
  feature: { color: 'bg-blue-500', name: 'Feature' },
  urgent: { color: 'bg-orange-500', name: 'Urgent' },
  review: { color: 'bg-purple-500', name: 'Review' },
  testing: { color: 'bg-green-500', name: 'Testing' }
};

export const INITIAL_DATA = [
  {
    id: 1,
    title: 'To Do',
    cards: [
      { id: 1, text: 'Design UI mockup', completed: false, priority: 'high', createdAt: new Date(Date.now() - 86400000).toISOString(), date: new Date(Date.now() + 86400000).toISOString().split('T')[0] },
      { id: 2, text: 'Set up project structure', completed: false, priority: 'medium', createdAt: new Date(Date.now() - 172800000).toISOString(), date: new Date(Date.now() + 172800000).toISOString().split('T')[0] },
      { id: 3, text: 'Install dependencies', completed: false, priority: 'low', createdAt: new Date(Date.now() - 259200000).toISOString(), date: new Date(Date.now() - 86400000).toISOString().split('T')[0] }
    ]
  },
  {
    id: 2,
    title: 'In Progress',
    cards: [
      { id: 4, text: 'Build header component', completed: false, priority: 'high', createdAt: new Date(Date.now() - 3600000).toISOString(), date: new Date().toISOString().split('T')[0] },
      { id: 5, text: 'Create card layout', completed: false, priority: 'medium', createdAt: new Date(Date.now() - 7200000).toISOString() },
      { id: 6, text: 'Add styling', completed: false, priority: 'low', createdAt: new Date(Date.now() - 10800000).toISOString(), date: new Date(Date.now() + 259200000).toISOString().split('T')[0] }
    ]
  },
  {
    id: 3,
    title: 'Done',
    cards: [
      { id: 7, text: 'Initialize React app', completed: true, priority: 'high', createdAt: new Date(Date.now() - 864000000).toISOString() },
      { id: 8, text: 'Create folder structure', completed: true, priority: 'medium', createdAt: new Date(Date.now() - 1728000000).toISOString() }
    ]
  }
];
