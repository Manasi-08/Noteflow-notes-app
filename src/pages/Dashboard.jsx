import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Pin, 
  Star, 
  FolderTree, 
  Plus, 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Layers, 
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import { getGreeting, formatRelativeTime } from '../utils/dateUtils';
import NoteCard from '../components/notes/NoteCard';

export default function Dashboard() {
  const { stats, activities, openNewNoteModal, viewMode } = useNotes();
  const greeting = getGreeting();

  const statCards = [
    {
      title: 'Total Notes',
      value: stats.total,
      description: 'Notes in workspace',
      icon: FileText,
      gradient: 'from-blue-600 to-indigo-600',
      bgGlow: 'shadow-blue-500/10',
      link: '/notes'
    },
    {
      title: 'Pinned Notes',
      value: stats.pinned,
      description: 'Prioritized at the top',
      icon: Pin,
      gradient: 'from-indigo-600 to-purple-600',
      bgGlow: 'shadow-indigo-500/10',
      link: '/pinned'
    },
    {
      title: 'Favorite Notes',
      value: stats.favorites,
      description: 'Starred for quick access',
      icon: Star,
      gradient: 'from-amber-500 to-orange-600',
      bgGlow: 'shadow-amber-500/10',
      link: '/favorites'
    },
    {
      title: 'Categories',
      value: stats.categoriesCount,
      description: 'Organized folders',
      icon: FolderTree,
      gradient: 'from-purple-600 to-pink-600',
      bgGlow: 'shadow-purple-500/10',
      link: '/categories'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      
      {/* Welcome & Overview Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-500 dark:text-indigo-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Workspace Overview
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {greeting}, Alex 👋
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Welcome to NoteFlow. You have <span className="text-indigo-500 font-semibold">{stats.total} notes</span> organized across <span className="text-indigo-500 font-semibold">{stats.categoriesCount} categories</span>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => openNewNoteModal()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/25 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create Note</span>
          </button>
        </div>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.link}
              className={`group p-5 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800/80 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 shadow-sm hover:shadow-xl ${card.bgGlow} transition-all duration-200 hover:-translate-y-0.5`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {card.title}
                </span>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${card.gradient} flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                  {card.value}
                </span>
                <span className="text-xs text-indigo-500 font-medium group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                  View <ArrowRight className="w-3 h-3" />
                </span>
              </div>
              <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Main Grid: Recently Created vs Recently Updated */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recently Created Notes */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500" />
              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                Recently Created
              </h2>
            </div>
            <Link
              to="/notes"
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              See all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.recentCreated.map((note) => (
              <NoteCard key={note.id} note={note} isListView={false} />
            ))}
          </div>
        </div>

        {/* Recently Updated Notes */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                Recently Updated
              </h2>
            </div>
            <Link
              to="/notes"
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              See all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.recentUpdated.map((note) => (
              <NoteCard key={note.id} note={note} isListView={false} />
            ))}
          </div>
        </div>

      </div>

      {/* Recent Activity Timeline & Category Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
        
        {/* Activity Timeline (2 Cols on lg) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                Recent Activity
              </h2>
            </div>
            <span className="text-xs text-gray-400">Live Workspace Log</span>
          </div>

          <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-5 divide-y divide-gray-100 dark:divide-gray-800/60 shadow-sm">
            {activities.slice(0, 5).map((act) => {
              const typeIcons = {
                create: <Plus className="w-3.5 h-3.5 text-indigo-500" />,
                update: <FileText className="w-3.5 h-3.5 text-purple-500" />,
                pin: <Pin className="w-3.5 h-3.5 text-blue-500 fill-current" />,
                unpin: <Pin className="w-3.5 h-3.5 text-gray-400" />,
                favorite: <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />,
                unfavorite: <Star className="w-3.5 h-3.5 text-gray-400" />,
                delete: <CheckCircle2 className="w-3.5 h-3.5 text-rose-500" />
              };

              const typeLabels = {
                create: 'Created note',
                update: 'Updated note',
                pin: 'Pinned note',
                unpin: 'Unpinned note',
                favorite: 'Favorited note',
                unfavorite: 'Unfavorited note',
                delete: 'Deleted note'
              };

              return (
                <div key={act.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                      {typeIcons[act.type] || <FileText className="w-3.5 h-3.5 text-gray-400" />}
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 block truncate">
                        {typeLabels[act.type] || 'Interacted with'}: "{act.noteTitle}"
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-gray-400 shrink-0">
                    {formatRelativeTime(act.timestamp)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown Card */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-500" />
              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                Category Split
              </h2>
            </div>
            <Link
              to="/categories"
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              All Categories
            </Link>
          </div>

          <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-5 space-y-3.5 shadow-sm">
            {stats.categoryCounts.map((cat) => {
              const percentage = stats.total > 0 ? Math.round((cat.count / stats.total) * 100) : 0;
              return (
                <div key={cat.id || cat.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-gray-700 dark:text-gray-300">{cat.name}</span>
                    <span className="text-gray-400">{cat.count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className={`h-1.5 rounded-full bg-gradient-to-r ${cat.color || 'from-indigo-500 to-purple-600'}`}
                      style={{ width: `${Math.max(5, percentage)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
