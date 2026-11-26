import React from 'react';
import { Plus, FileText, RotateCcw } from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import FilterBar from '../components/notes/FilterBar';
import NoteCard from '../components/notes/NoteCard';

export default function AllNotes() {
  const { filteredNotes, notes, viewMode, openNewNoteModal, clearFilters } = useNotes();

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Page Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            All Notes
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-1">
            Browse, search, and manage your complete note collection.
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

      {/* Advanced Filter and Search Bar */}
      <FilterBar />

      {/* Notes Grid or List */}
      {filteredNotes.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} isListView={false} />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} isListView={true} />
            ))}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="py-16 text-center rounded-2xl border border-dashed border-slate-200 dark:border-gray-800 bg-white dark:bg-[#111827] p-8">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-3">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            {notes.length === 0 ? 'No notes in your workspace yet' : 'No matching notes found'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 max-w-sm mx-auto mb-5">
            {notes.length === 0
              ? 'Click below to create your very first note.'
              : 'Try searching with a different keyword or reset active filters.'}
          </p>
          <div className="flex items-center justify-center gap-3">
            {notes.length === 0 ? (
              <button
                onClick={() => openNewNoteModal()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Create First Note</span>
              </button>
            ) : (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs text-slate-700 dark:text-gray-200 bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
