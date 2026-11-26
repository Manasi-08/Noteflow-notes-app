import React from 'react';
import { 
  Menu, 
  Search, 
  Moon, 
  Sun, 
  Plus, 
  Command, 
  Bell,
  Sparkles
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useNotes } from '../../context/NotesContext';

export default function Header({ onOpenMobileNav }) {
  const { theme, toggleTheme } = useTheme();
  const { setIsSearchModalOpen, openNewNoteModal } = useNotes();

  return (
    <header className="h-16 shrink-0 bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800/80 px-4 sm:px-6 flex items-center justify-between z-20">
      {/* Left: Mobile Nav Button & Search Bar Trigger */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="lg:hidden p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Button */}
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-gray-100/80 hover:bg-gray-100 dark:bg-gray-800/60 dark:hover:bg-gray-800 border border-gray-200/80 dark:border-gray-700/60 text-gray-500 dark:text-gray-400 text-xs sm:text-sm transition-all duration-150 w-44 sm:w-64 md:w-80 group shadow-sm"
        >
          <Search className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors shrink-0" />
          <span className="truncate">Quick search notes...</span>
          <span className="ml-auto hidden sm:flex items-center gap-0.5 text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-400">
            <Command className="w-3 h-3" /> K
          </span>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick New Note Button */}
        <button
          onClick={() => openNewNoteModal()}
          className="flex items-center gap-1.5 py-1.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md shadow-indigo-600/20 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Note</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform duration-300" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600 hover:-rotate-12 transition-transform duration-300" />
          )}
        </button>

        <div className="h-5 w-px bg-gray-200 dark:bg-gray-800 mx-1 hidden sm:block" />

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2.5 pl-1">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-[1.5px] cursor-pointer hover:shadow-glow-sm transition-shadow">
            <div className="w-full h-full rounded-[10px] bg-white dark:bg-[#0B0F19] flex items-center justify-center font-bold text-xs text-indigo-500">
              NF
            </div>
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 leading-tight">Alex Vance</span>
            <span className="text-[10px] text-gray-400 leading-tight">Pro Plan</span>
          </div>
        </div>
      </div>
    </header>
  );
}
