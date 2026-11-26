import React from 'react';
import { Pin, Plus } from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import FilterBar from '../components/notes/FilterBar';
import NoteCard from '../components/notes/NoteCard';

export default function PinnedNotes() {
  const { notes, viewMode, openNewNoteModal, searchQuery } = useNotes();

  const pinnedNotes = notes.filter((n) => n.isPinned && (
    !searchQuery ||
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.category.toLowerCase().includes(searchQuery.toLowerCase())
  ));

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Pin className="w-7 h-7 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
            Pinned Notes
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-1">
            Prioritized notes pinned to the top of your workspace.
          </p>
        </div>

        <button
          onClick={() => openNewNoteModal()}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </div>

      <FilterBar hideCategoryFilter={false} />

      {/* Grid or List */}
      {pinnedNotes.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {pinnedNotes.map((note) => (
              <NoteCard key={note.id} note={note} isListView={false} />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {pinnedNotes.map((note) => (
              <NoteCard key={note.id} note={note} isListView={true} />
            ))}
          </div>
        )
      ) : (
        <div className="py-16 text-center rounded-2xl border border-dashed border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-8">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-3">
            <Pin className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            No pinned notes
          </h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 max-w-sm mx-auto">
            Click the pin icon on any note to keep it anchored at the top.
          </p>
        </div>
      )}
    </div>
  );
}
