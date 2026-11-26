import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Pin, 
  Star, 
  FolderTree, 
  Plus, 
  ArrowRight, 
  Clock, 
  Sparkles
} from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import { getGreeting } from '../utils/dateUtils';
import NoteCard from '../components/notes/NoteCard';

export default function Dashboard() {
  const { stats, openNewNoteModal } = useNotes();
  const greeting = getGreeting();

  const statCards = [
    {
      title: 'Total Notes',
      value: stats.total,
      description: 'Notes in your collection',
      icon: FileText,
      lightBg: 'bg-indigo-50/70 text-indigo-700 border-indigo-100',
      darkBg: 'dark:bg-indigo-950/30 dark:text-indigo-400 dark:border-indigo-900/40',
      link: '/notes'
    },
    {
      title: 'Pinned Notes',
      value: stats.pinned,
      description: 'Prioritized at the top',
      icon: Pin,
      lightBg: 'bg-purple-50/70 text-purple-700 border-purple-100',
      darkBg: 'dark:bg-purple-950/30 dark:text-purple-400 dark:border-purple-900/40',
      link: '/pinned'
    },
    {
      title: 'Favorite Notes',
      value: stats.favorites,
      description: 'Marked as important',
      icon: Star,
      lightBg: 'bg-amber-50/70 text-amber-700 border-amber-100',
      darkBg: 'dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/40',
      link: '/favorites'
    },
    {
      title: 'Categories',
      value: stats.categoriesCount,
      description: 'Organized topic folders',
      icon: FolderTree,
      lightBg: 'bg-sky-50/70 text-sky-700 border-sky-100',
      darkBg: 'dark:bg-sky-950/30 dark:text-sky-400 dark:border-sky-900/40',
      link: '/categories'
    }
  ];

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-gray-800 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              Personal Workspace
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {greeting} 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400">
            You currently have <strong className="text-indigo-600 dark:text-indigo-400">{stats.total} notes</strong> saved in your local workspace.
          </p>
        </div>

        <button
          onClick={() => openNewNoteModal()}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Note</span>
        </button>
      </div>

      {/* 4 Real Metrics Cards (Calculated directly from notes) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.link}
              className={`p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 shadow-sm hover:shadow-md transition-all duration-200 group`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-500 dark:text-gray-400">
                  {card.title}
                </span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${card.lightBg} ${card.darkBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {card.value}
                </span>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                  View <ArrowRight className="w-3 h-3" />
                </span>
              </div>
              <p className="text-[11px] text-slate-400 dark:text-gray-500 mt-1">
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Recently Updated Notes Section (Real data) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Recently Updated Notes
            </h2>
          </div>
          <Link
            to="/notes"
            className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            View all notes <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {stats.recentUpdated.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.recentUpdated.map((note) => (
              <NoteCard key={note.id} note={note} isListView={false} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center rounded-2xl border border-dashed border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-6">
            <FileText className="w-8 h-8 text-slate-300 dark:text-gray-600 mx-auto mb-2" />
            <p className="text-xs text-slate-500 dark:text-gray-400">No notes created yet.</p>
            <button
              onClick={() => openNewNoteModal()}
              className="mt-3 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              + Create your first note
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
