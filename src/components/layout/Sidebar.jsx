import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Pin, 
  Star, 
  FolderTree, 
  Settings, 
  Plus, 
  StickyNote,
  GraduationCap
} from 'lucide-react';
import { useNotes } from '../../context/NotesContext';

export default function Sidebar({ onCloseMobile }) {
  const { stats, categories, setSelectedCategory, openNewNoteModal } = useNotes();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'All Notes', path: '/notes', icon: FileText, badge: stats.total },
    { name: 'Pinned Notes', path: '/pinned', icon: Pin, badge: stats.pinned },
    { name: 'Favorites', path: '/favorites', icon: Star, badge: stats.favorites },
    { name: 'Categories', path: '/categories', icon: FolderTree, badge: stats.categoriesCount },
    { name: 'Interview Guide', path: '/interview-guide', icon: GraduationCap },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 h-full flex flex-col bg-white dark:bg-[#0E131F] border-r border-slate-200 dark:border-gray-800 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-200 dark:border-gray-800">
        <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
          <StickyNote className="w-4 h-4" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Note<span className="text-indigo-600 dark:text-indigo-400">Flow</span></span>
          <span className="text-[11px] text-slate-500 dark:text-gray-400">Personal Notes Manager</span>
        </div>
      </div>

      {/* New Note Button */}
      <div className="p-4 pb-2">
        <button
          onClick={() => {
            openNewNoteModal();
            if (onCloseMobile) onCloseMobile();
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
          <kbd className="hidden sm:inline-block ml-auto text-[10px] bg-indigo-700/60 px-1.5 py-0.5 rounded text-indigo-100 font-mono">
            Ctrl+N
          </kbd>
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-gray-500">
          Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 font-semibold border border-indigo-100 dark:border-indigo-900/40'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800/60'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </div>
              {item.badge !== undefined && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}

        {/* Categories Quick Filter */}
        <div className="pt-5 px-3 pb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-gray-500">
            Categories
          </span>
          <NavLink
            to="/categories"
            onClick={onCloseMobile}
            className="text-[11px] text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
          >
            Manage
          </NavLink>
        </div>

        <div className="space-y-0.5">
          {categories.map((cat) => (
            <NavLink
              key={cat.id || cat.name}
              to="/notes"
              onClick={() => {
                setSelectedCategory(cat.name);
                if (onCloseMobile) onCloseMobile();
              }}
              className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="truncate">{cat.name}</span>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
}
