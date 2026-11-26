// Preloaded starter notes for first-time use
export const INITIAL_CATEGORIES = [
  { id: 'work', name: 'Work', color: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-800' },
  { id: 'personal', name: 'Personal', color: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-800' },
  { id: 'ideas', name: 'Ideas', color: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-800' },
  { id: 'study', name: 'Study', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800' }
];

export const INITIAL_NOTES = [
  {
    id: 'note-1',
    title: 'Project Architecture & Tech Stack Notes',
    content: `Key technical decisions for NoteFlow:
- React 18: Used for component-based UI and reactive state updates.
- Tailwind CSS: Provides utility classes without bloating CSS bundle size.
- LocalStorage: Enables instant offline saving without requiring a cloud backend.
- Context API: Manages global state cleanly without needing Redux or external stores.`,
    category: 'Work',
    tags: ['React', 'Architecture', 'Notes'],
    isPinned: true,
    isFavorite: true,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),  // 2 hours ago
  },
  {
    id: 'note-2',
    title: 'Frontend Interview Preparation Checklist',
    content: `Topics to revise before the technical round:
1. JavaScript closures, event loop, and promises.
2. React Virtual DOM, reconciliation, and hooks lifecycle.
3. Debouncing vs Throttling implementation.
4. CSS Flexbox, Grid, and responsive media queries.
5. REST APIs, error handling, and web storage limits.`,
    category: 'Study',
    tags: ['Interview', 'JavaScript', 'Revision'],
    isPinned: true,
    isFavorite: true,
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),  // 5 hours ago
  },
  {
    id: 'note-3',
    title: 'Weekly Sprint Goals & Action Items',
    content: `Tasks to complete this week:
- [x] Set up React Router navigation for all routes.
- [x] Implement real-time search filtering across titles and content.
- [ ] Add unit tests for utility functions.
- [ ] Record a 2-minute demo video for my portfolio.`,
    category: 'Work',
    tags: ['Sprint', 'Planning', 'Tasks'],
    isPinned: false,
    isFavorite: false,
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'note-4',
    title: 'Productivity Habits for Developers',
    content: `Simple daily habits to maintain focus:
- Start the day by reviewing top 3 priorities.
- Use 50-minute focused coding intervals.
- Keep a quick scratchpad for ideas so you don't break concentration.
- Review and organize notes at the end of each work session.`,
    category: 'Personal',
    tags: ['Habits', 'Productivity'],
    isPinned: false,
    isFavorite: true,
    createdAt: new Date(Date.now() - 3600000 * 96).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  }
];
