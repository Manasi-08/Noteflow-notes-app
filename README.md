# NoteFlow — Notes Management Web Application

> A clean, responsive Notes Management Web Application built with **React 18**, **Vite**, and **Tailwind CSS**. Designed with an intuitive SaaS aesthetic, persistent LocalStorage data, debounced auto-saving, and keyboard navigation.

---

## 🌟 Overview

**NoteFlow** is a modern personal notes manager developed to provide a smooth, responsive, and organized note-taking experience directly in the browser.

Data is saved automatically to the browser's `localStorage`, making it fully functional offline without requiring an external backend or database.

---

## ✨ Features

- **Executive Dashboard**: Real-time statistics (Total Notes, Pinned Notes, Favorite Notes, and Categories) calculated strictly from saved notes.
- **Full CRUD Note Operations**: Create, edit, view, and delete notes with safety confirmation dialogs.
- **Debounced Auto-Save**: Automatically saves notes 1 second after typing stops, ensuring smooth typing performance.
- **Search & Filtering**: Real-time multi-field search across titles and content, category filtering, and sorting (Newest, Oldest, Recently Updated).
- **Dual View Layout**: Switch between responsive Grid View and compact List View with persistent preference.
- **Light & Dark Theme**: Toggle between a clean daylight theme (white with soft lavender & light blue accents) and a deep navy dark theme.
- **Global Keyboard Shortcuts**:
  - `Ctrl + K`: Open quick search modal
  - `Ctrl + N`: Open note creation modal
  - `Escape`: Close active modal
- **Data Export**: Export single notes as TXT files, or export complete JSON backups in Settings.
- **Interview Preparation Guide**: Includes an in-app and markdown interview preparation guide to help explain every component and technical decision.

---

## 🛠️ Technology Stack

- **Frontend Library**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **Unique IDs**: UUID v4
- **Storage**: Browser LocalStorage

---

## 📂 Project Structure

```plaintext
src/
├── context/
│   ├── NotesContext.jsx     # Master state management (CRUD, filters, statistics)
│   ├── ThemeContext.jsx     # Dark & Light theme management
│   └── ToastContext.jsx     # Floating notification alerts
├── layouts/
│   └── MainLayout.jsx       # App layout (Sidebar, Header, Mobile Nav, Modals)
├── components/
│   ├── layout/              # Header, Sidebar, and MobileNav
│   ├── notes/               # NoteCard, NoteEditorModal, NoteViewModal, FilterBar
│   ├── search/              # QuickSearchModal (Ctrl+K palette)
│   └── common/              # ConfirmDialog
├── hooks/
│   ├── useDebounce.js       # Debounce utility hook
│   └── useKeyboardShortcut.js # Global hotkeys hook with cleanup
├── utils/
│   ├── storage.js           # LocalStorage wrapper
│   ├── dateUtils.js         # Relative timestamps and date formatting
│   ├── exportUtils.js       # TXT and JSON export handlers
│   └── sampleData.js        # Initial starter notes
└── pages/
    ├── Dashboard.jsx        # Real statistics, quick actions, and recent notes
    ├── AllNotes.jsx         # Full notes collection with filters
    ├── PinnedNotes.jsx      # Pinned notes view
    ├── Favorites.jsx        # Favorite notes view
    ├── Categories.jsx       # Category workspaces management
    ├── Settings.jsx         # Theme switcher, backups, and shortcuts
    └── InterviewGuide.jsx   # In-app printable interview guide
```

---

## 🚀 Getting Started

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd "Notes App"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

### Building for Production

To test the production build:

```bash
npm run build
npm run preview
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
