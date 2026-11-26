# NoteFlow ⚡ — Premium Notes Management SaaS Application

> A modern, high-performance Notes Management Web Application engineered with **React 18**, **Vite**, and **Tailwind CSS**. Designed with a deep navy and charcoal SaaS aesthetic, responsive glassmorphism effects, local-first offline persistence, and keyboard-driven productivity workflows.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.1-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.16-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 🌟 Overview

**NoteFlow** is a portfolio-ready notes workspace built to provide the feel and responsiveness of a modern Silicon Valley SaaS productivity suite (such as Linear, Notion, and Raycast). 

Featuring an offline-first storage architecture with instant `localStorage` synchronization, NoteFlow empowers professionals, engineers, and creators to capture ideas, organize complex projects, track meeting notes, and filter through knowledge with zero latency.

---

## ✨ Key Features

### 1. 📊 Executive SaaS Dashboard
- **Live Statistics Overview**: Real-time counters for Total Notes, Pinned Notes, Favorites, and Active Categories.
- **Dynamic Time Greeting**: Context-aware greeting (`Good morning`, `Good afternoon`, `Good evening`).
- **Recent Activity Feed**: Real-time chronological audit trail of recent creations, edits, pins, and favorites.
- **Dual Recents Split**: Dedicated panels for Recently Created vs. Recently Updated notes.
- **Category Split Analytics**: Visual percentage progress bars of note distributions across workspaces.

### 2. 📝 Full-Featured Note Editor & Markdown Hub
- **Auto-Save Resilience**: Automatically persists modifications in real-time with an active save status indicator.
- **Markdown Formatting Toolbar**: Instant shortcuts for bold, italics, headings, bullet lists, ordered lists, task checkboxes, code blocks, and blockquotes.
- **Tag Management**: Dynamic chip-based tagging with inline removal and keyboard creation on `Enter`.
- **Word & Character Metrics**: Live counters for both word count and character count.
- **Color Accent & Category Mapping**: Assign notes to custom or predefined categories with gradient tags.
- **Reader Modal**: Formatted reading view with one-click clipboard copying and TXT export.

### 3. 🔍 Advanced Search, Filters & Organization
- **Real-Time Instant Search**: Fast, multi-field search scanning note titles, content, categories, and tags.
- **Global Command Palette (`Ctrl + K` / `⌘ + K`)**: Quick-jump search modal accessible from anywhere in the application.
- **Granular Sorting**: Sort by Newest First, Oldest First, Recently Updated, Alphabetical (A-Z), and Reverse (Z-A).
- **Dual Layout Toggle**: Switch between responsive Masonry Grid View and Compact List View with persistent preference.
- **Quick Filter Pills**: Instant one-click toggles for Pinned, Favorites, and specific Categories.

### 4. 📂 Dynamic Categories & Workspace Segmentation
- **Create Custom Categories**: Create unlimited workspaces with automatic color gradient assignment.
- **Category Safe Deletion**: Deleting a category safely relocates associated notes to the primary workspace without data loss.

### 5. 🎨 Aesthetic UI/UX & Dark/Light Themes
- **SaaS Dark Mode**: Charcoal navy palette (`#0B0F19`, `#111827`, `#1E293B`) paired with indigo and purple accents.
- **Glassmorphism**: Subtle `backdrop-blur-md` panels with semi-transparent borders.
- **Smooth Transitions**: Micro-interactions, hover card lifts, and modal scale animations.
- **Responsive Architecture**: Polished navigation drawer on mobile and tablets; fixed sidebar on desktop.

### 6. 💾 Backup & Data Portability
- **JSON Full Backup**: One-click export of your complete notes database and settings.
- **TXT Archive**: Export single notes or an entire consolidated text document.
- **Restore Sample Data**: Reset to default demonstration state at any time.

---

## ⌨️ Global Keyboard Shortcuts

| Shortcut | Action | Description |
| :--- | :--- | :--- |
| **`Ctrl + K`** / **`⌘ + K`** | Quick Search Palette | Opens the global search modal from any screen |
| **`Ctrl + N`** / **`⌘ + N`** | Create Note | Immediately launches the NoteFlow creation modal |
| **`Escape`** | Close | Closes any open modal, reader, or search palette |
| **`Enter`** *(in tag input)* | Add Tag | Converts tag input text into a tag chip |

---

## 🛠️ Technology Stack

- **Core Library**: [React 18.3](https://reactjs.org/) (Hooks, Context API, Suspense-ready)
- **Bundler & Tooling**: [Vite 6.0](https://vitejs.dev/) (Lightning-fast HMR and optimized Rollup builds)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/) with PostCSS & Autoprefixer
- **Routing**: [React Router DOM v6](https://reactrouter.com/) (Declarative client-side routing)
- **Icons**: [Lucide React](https://lucide.dev/) (Tree-shakeable SVG icon collection)
- **Unique Identifiers**: [UUID v4](https://github.com/uuidjs/uuid)
- **Persistence**: Browser `localStorage` API with namespace safety and fallback handling

---

## 📂 Project Structure

```plaintext
NoteFlow/
├── index.html                   # HTML entry point with Plus Jakarta Sans & JetBrains Mono
├── package.json                 # Project dependencies and build scripts
├── postcss.config.js            # PostCSS configuration for Tailwind
├── tailwind.config.js           # Custom design tokens, colors, shadows, and animations
├── vercel.json                  # Vercel SPA routing rewrites configuration
├── vite.config.js               # Vite build and development configuration
├── .gitignore                   # Git ignore specifications
├── src/
│   ├── main.jsx                 # React root render
│   ├── App.jsx                  # Application router and global context providers
│   ├── index.css                # Global base styles, scrollbar styling, glassmorphism
│   ├── context/
│   │   ├── NotesContext.jsx     # Master state management (Notes, Categories, Activities)
│   │   ├── ThemeContext.jsx     # Dark/Light theme state and HTML root class sync
│   │   └── ToastContext.jsx     # Toast notifications provider and queue
│   ├── layouts/
│   │   └── MainLayout.jsx       # App shell (Sidebar, Header, Mobile Drawer, Modals)
│   ├── pages/
│   │   ├── Dashboard.jsx        # SaaS metrics, recent notes, and activity timeline
│   │   ├── AllNotes.jsx         # Complete note collection with search and filters
│   │   ├── PinnedNotes.jsx      # Dedicated pinned notes view
│   │   ├── Favorites.jsx        # Dedicated favorites view
│   │   ├── Categories.jsx       # Category workspace management and creator
│   │   └── Settings.jsx         # Backups, theme selection, and shortcut guide
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx       # Global header with search trigger, theme toggle, profile
│   │   │   ├── Sidebar.jsx      # Desktop navigation sidebar with live counters
│   │   │   └── MobileNav.jsx    # Responsive mobile drawer with backdrop overlay
│   │   ├── notes/
│   │   │   ├── NoteCard.jsx     # Interactive note card (supports Grid & List modes)
│   │   │   ├── NoteEditorModal.jsx # Auto-saving note editor with markdown toolbar
│   │   │   ├── NoteViewModal.jsx   # Formatted reader view with export & copy
│   │   │   └── FilterBar.jsx    # Search bar, category pills, sort dropdown, view toggle
│   │   ├── search/
│   │   │   └── QuickSearchModal.jsx # Command palette modal (Ctrl+K)
│   │   └── common/
│   │       └── ConfirmDialog.jsx    # Accessible modal for deletion confirmations
│   ├── hooks/
│   │   ├── useDebounce.js       # Input debounce utility for search
│   │   └── useKeyboardShortcut.js # Global hotkey event listener hook
│   └── utils/
│       ├── dateUtils.js         # Relative timestamps ('2h ago', 'Yesterday') & greetings
│       ├── exportUtils.js       # TXT and JSON export handlers
│       ├── sampleData.js        # Default demonstration notes and categories
│       └── storage.js           # Safe localStorage wrapper
└── dist/                        # Production build output
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) version **18.x** or **20.x+**
- `npm` or `pnpm`

### Installation

1. **Clone or open the project folder**:
   ```bash
   cd "d:\practices\PROJECTALL\Internship\Notes App"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

### Production Build

To compile a minified, production-ready bundle:

```bash
npm run build
```

To preview the built production bundle locally:

```bash
npm run preview
```

---

## 🌐 Deployment to Vercel

NoteFlow is configured for one-click deployment to **Vercel**. A `vercel.json` rewrite file is included in the root directory to guarantee smooth client-side routing on hard refreshes.

### Method 1: Deploy with Vercel CLI

```bash
npm install -g vercel
vercel
```

### Method 2: Deploy via GitHub & Vercel Dashboard

1. Push your repository to GitHub (see instructions below).
2. Go to [Vercel](https://vercel.com) and log in.
3. Click **"Add New Project"** and import your `noteflow` repository.
4. Framework Preset will auto-detect **Vite**.
5. Click **"Deploy"**. Your application will be live in under 60 seconds!

---

## 📦 GitHub Publishing Instructions

To publish this project to your GitHub profile:

1. **Initialize and stage files** (already initialized):
   ```bash
   git add .
   git commit -m "feat: complete NoteFlow production-ready SaaS notes application"
   ```

2. **Create a new repository** on [GitHub.com](https://github.com/new):
   - Repository name: `noteflow`
   - Description: `⚡ Premium Notes Management Web Application built with React.js, Tailwind CSS, and Vite.`
   - Public: Selected
   - Do **not** initialize with README or .gitignore (already present).

3. **Link remote and push**:
   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/noteflow.git
   git branch -M main
   git push -u origin main
   ```

---

## 🔮 Future Roadmap & Improvements

- [ ] **Rich Markdown WYSIWYG**: Integration with TipTap or Slate for inline rich text.
- [ ] **Cloud Backend Synchronization**: Optional Firebase or Supabase authentication & cloud database sync.
- [ ] **Encrypted Notes**: Client-side AES-256 encryption for confidential and password-protected notes.
- [ ] **Visual Node Graph**: Interactive canvas visualizing links and category relationships between notes.
- [ ] **Voice-to-Text Transcription**: Browser speech recognition for dictating notes on the fly.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
