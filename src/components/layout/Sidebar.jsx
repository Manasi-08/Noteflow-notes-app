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
  Sparkles, 
  Zap,
  GraduationCap
} from 'lucide-react';
import { useNotes } from '../../context/NotesContext';

export default function Sidebar({ onCloseMobile }) {
  const { stats, categories, setSelectedCategory, openNewNoteModal } = useNotes();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'All Notes', path: '/notes', icon: FileText, badge: stats.total },
    { name: 'Pinned', path: '/pinned', icon: Pin, badge: stats.pinned },
    { name: 'Favorites', path: '/favorites', icon: Star, badge: stats.favorites },
    { name: 'Categories', path: '/categories', icon: FolderTree, badge: stats.categoriesCount },
    { name: 'Interview Guide', path: '/interview-guide', icon: GraduationCap, highlight: true },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 h-full flex flex-col bg-white dark:bg-[#0E131F] border-r border-gray-200 dark:border-gray-800/80 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-gray-200 dark:border-gray-800/80">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-lg text-gray-900 dark:text-white tracking-tight">Note<span className="text-indigo-500">Flow</span></span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border border-indigo-500/20">
              PRO
            </span>
          </div>
          <span className="text-[11px] text-gray-500 dark:text-gray-400">Workspace Hub</span>
        </div>
      </div>

      {/* Quick Action Button */}
      <div className="p-4 pb-2">
        <button
          onClick={() => {
            openNewNoteModal();
            if (onCloseMobile) onCloseMobile();
          }}
          className="w-full group relative flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/30 active:scale-[0.98] transition-all duration-200"
        >
          <Plus className="w-4 h-4 transition-transform group-hover:rotate-90 duration-200" />
          <span>New Note</span>
          <kbd className="hidden sm:inline-block ml-auto text-[10px] bg-white/20 px-1.5 py-0.5 rounded text-white font-mono">
            Ctrl+N
          </kbd>
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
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
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-600/15 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-500/20 shadow-sm font-semibold'
                    : item.highlight
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 hover:bg-indigo-100/60'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800/60'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 shrink-0 ${item.highlight ? 'text-indigo-500' : ''}`} />
                <span>{item.name}</span>
              </div>
              {item.badge !== undefined && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                  {item.badge}
                </span>
              )}
              {item.highlight && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500 text-white">
                  Prep
                </span>
              )}
            </NavLink>
          );
        })}

        {/* Categories Quick Filter */}
        <div className="pt-5 px-3 pb-2 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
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
              className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${cat.color || 'from-indigo-500 to-purple-600'}`} />
                <span className="truncate">{cat.name}</span>
              </div>
              <span className="text-[11px] text-gray-400">
                {stats.categoryCounts.find(c => c.name.toLowerCase() === cat.name.toLowerCase())?.count || 0}
              </span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Pro Badge & Storage Indicator */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800/80">
        <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border border-indigo-500/15 dark:border-indigo-500/20">
          <div className="flex items-center gap-2 mb-1.5">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold text-gray-900 dark:text-white">Local-First Storage</span>
          </div>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed mb-2">
            Auto-synced to your browser storage with zero latency.
          </p>
          <div className="w-full bg-gray-200 dark:bg-gray-700/60 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-indigo-500 h-1.5 rounded-full" 
              style={{ width: `${Math.min(100, Math.max(10, stats.total * 6))}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] text-gray-400 mt-1">
            <span>{stats.total} notes stored</span>
            <span>Offline Ready</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
