export const INITIAL_CATEGORIES = [
  { id: 'work', name: 'Work', color: 'from-blue-500 to-indigo-600', textColor: 'text-blue-500', bgLight: 'bg-blue-50 dark:bg-blue-950/40' },
  { id: 'personal', name: 'Personal', color: 'from-emerald-500 to-teal-600', textColor: 'text-emerald-500', bgLight: 'bg-emerald-50 dark:bg-emerald-950/40' },
  { id: 'ideas', name: 'Ideas', color: 'from-amber-500 to-orange-600', textColor: 'text-amber-500', bgLight: 'bg-amber-50 dark:bg-amber-950/40' },
  { id: 'projects', name: 'Projects', color: 'from-purple-500 to-pink-600', textColor: 'text-purple-500', bgLight: 'bg-purple-50 dark:bg-purple-950/40' },
  { id: 'study', name: 'Study', color: 'from-cyan-500 to-blue-600', textColor: 'text-cyan-500', bgLight: 'bg-cyan-50 dark:bg-cyan-950/40' },
  { id: 'meetings', name: 'Meetings', color: 'from-rose-500 to-red-600', textColor: 'text-rose-500', bgLight: 'bg-rose-50 dark:bg-rose-950/40' }
];

export const INITIAL_NOTES = [
  {
    id: 'note-1',
    title: '🚀 Q3 SaaS Product Roadmap & Feature Milestones',
    content: `# Executive Summary
Our main focus for Q3 is delivering seamless real-time synchronization, enterprise-grade audit logging, and modern customizable dashboards.

### Key Objectives:
1. **Core Platform Modernization**: Upgrade frontend architecture to React 18 and Vite for sub-second build times.
2. **Offline Resilience**: Implement aggressive LocalStorage caching with background reconciliation.
3. **Collaboration Features**: Add multi-user workspace sharing with granular role-based permissions.
4. **Performance Target**: Ensure First Contentful Paint remains under 0.8s on all modern devices.

> "Simplicity is the prerequisite for reliability." – Edsger W. Dijkstra`,
    category: 'Work',
    tags: ['Roadmap', 'Strategy', 'Q3', 'SaaS'],
    isPinned: true,
    isFavorite: true,
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(), // 4 hours ago
    updatedAt: new Date(Date.now() - 1800000).toISOString(),   // 30 mins ago
    color: 'default'
  },
  {
    id: 'note-2',
    title: '💡 AI-Powered Smart Tagging & Knowledge Graph',
    content: `Brainstorming concept for semantic linking in NoteFlow:

- Automatically parse note content and suggest contextual tags (e.g. #architecture, #finance, #react).
- Generate bidirectional wiki-style links between notes using [[Note Title]] syntax.
- Visual node graph displaying connections between ideas and categories.
- Local vector embeddings for semantic similarity search without sending confidential notes to third-party servers.

Next step: Build proof of concept with client-side WebAssembly embedding model.`,
    category: 'Ideas',
    tags: ['AI', 'Innovation', 'Graph', 'UX'],
    isPinned: true,
    isFavorite: true,
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    color: 'purple'
  },
  {
    id: 'note-3',
    title: '🎨 NoteFlow Design System & Aesthetic Principles',
    content: `Guidelines for maintaining a high-fidelity dark SaaS experience:

- **Surface Palette**: Deep charcoal navy (#0B0F19), card background (#111827), subtle border highlights (#1F293D).
- **Accents**: Indigo (#6366F1) for primary interactions, Purple (#8B5CF6) for creative sparks, Blue (#3B82F6) for system indicators.
- **Glassmorphism**: Subtle 12-16px backdrop-blur with 1px semi-transparent borders for high-depth visual hierarchy.
- **Micro-interactions**: Hover card transitions, tactile button press states, smooth modal transitions.
- **Typography**: Plus Jakarta Sans for titles and body, JetBrains Mono for code snippets.`,
    category: 'Projects',
    tags: ['DesignSystem', 'Tailwind', 'UI/UX', 'DarkTheme'],
    isPinned: false,
    isFavorite: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    color: 'indigo'
  },
  {
    id: 'note-4',
    title: '📅 Weekly Engineering Sync – Sprint Planning',
    content: `Attendees: Lead Architect, Senior Frontend Dev, QA Engineer, Product Manager

### Agenda & Action Items:
- **Sprint Goal**: Ship NoteFlow V1 with full CRUD, real-time search, tag filtering, and export capabilities.
- **Frontend**: Finalize keyboard shortcuts (Ctrl+K for global search modal, Ctrl+N for quick note creation).
- **UX Polish**: Add auto-save indicators and smooth toast notification animations.
- **QA Verification**: Cross-browser testing on Chrome, Firefox, Safari, and mobile viewport responsiveness.

Status: On track for on-time delivery with zero critical bugs.`,
    category: 'Meetings',
    tags: ['Sprint', 'Meeting', 'Engineering', 'Agile'],
    isPinned: false,
    isFavorite: false,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    color: 'default'
  },
  {
    id: 'note-5',
    title: '📚 Distributed Systems Reading List & Takeaways',
    content: `Core papers and books to study this quarter:

1. **Designing Data-Intensive Applications** by Martin Kleppmann
   - Focus: Partitioning, replication, consensus, and CAP theorem nuances.
2. **Raft Consensus Algorithm**:
   - Leader election, log replication, safety guarantees.
3. **CRDTs (Conflict-free Replicated Data Types)**:
   - State-based vs Operation-based CRDTs for collaborative real-time note editing.

Key insight: Understand trade-offs between strong consistency and high availability in distributed environments.`,
    category: 'Study',
    tags: ['Architecture', 'Reading', 'Learning', 'DistributedSystems'],
    isPinned: false,
    isFavorite: false,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
    updatedAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    color: 'cyan'
  },
  {
    id: 'note-6',
    title: '🌿 Personal Wellbeing & Daily Habits Tracker',
    content: `Daily routines for sustainable peak performance:

- **Morning**: 20 min morning sunlight walk, 10 min mindfulness, hydration (500ml water before coffee).
- **Deep Work**: Two 90-minute uninterrupted focus blocks before lunch.
- **Evening**: Digital sunset 1 hour before sleep, reading fiction, reflection on daily wins.

Quote to remember: "We are what we repeatedly do. Excellence, then, is not an act, but a habit."`,
    category: 'Personal',
    tags: ['Habits', 'Productivity', 'Health', 'Routines'],
    isPinned: false,
    isFavorite: true,
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    color: 'emerald'
  }
];

export const INITIAL_ACTIVITIES = [
  { id: 'act-1', type: 'create', noteTitle: '🚀 Q3 SaaS Product Roadmap & Feature Milestones', timestamp: new Date(Date.now() - 3600000 * 4).toISOString() },
  { id: 'act-2', type: 'pin', noteTitle: '🚀 Q3 SaaS Product Roadmap & Feature Milestones', timestamp: new Date(Date.now() - 3600000 * 3).toISOString() },
  { id: 'act-3', type: 'update', noteTitle: '🚀 Q3 SaaS Product Roadmap & Feature Milestones', timestamp: new Date(Date.now() - 1800000).toISOString() },
  { id: 'act-4', type: 'favorite', noteTitle: '💡 AI-Powered Smart Tagging & Knowledge Graph', timestamp: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: 'act-5', type: 'create', noteTitle: '🎨 NoteFlow Design System & Aesthetic Principles', timestamp: new Date(Date.now() - 86400000 * 2).toISOString() },
];
