import React from 'react';
import { 
  Menu, 
  Search, 
  Moon, 
  Sun, 
  Plus, 
  Command
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useNotes } from '../../context/NotesContext';

export default function Header({ onOpenMobileNav }) {
  const { theme, toggleTheme } = useTheme();
  const { setIsSearchModalOpen, openNewNoteModal } = useNotes();

  return (
    <header className="h-16 shrink-0 bg-white dark:bg-[#0B0F19] border-b border-slate-200 dark:border-gray-800 px-4 sm:px-6 flex items-center justify-between z-20">
      {/* Left: Mobile Nav Button & Search Bar Trigger */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Button */}
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-[#111827] dark:hover:bg-gray-800 border border-slate-200 dark:border-gray-700/80 text-slate-500 dark:text-gray-400 text-xs sm:text-sm transition-all duration-150 w-48 sm:w-64 md:w-72 group shadow-sm"
        >
          <Search className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shrink-0" />
          <span className="truncate">Search notes...</span>
          <span className="ml-auto hidden sm:flex items-center gap-0.5 text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-gray-700 text-slate-400">
            <Command className="w-3 h-3" /> K
          </span>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* New Note Button */}
        <button
          onClick={() => openNewNoteModal()}
          className="flex items-center gap-1.5 py-2 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>

        {/* Theme Toggle (Light / Dark) */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 border border-slate-200 dark:border-gray-700 transition-all"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>
      </div>
    </header>
  );
}
