import React from 'react';
import { Plus, FileText, Sparkles, RotateCcw } from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import FilterBar from '../components/notes/FilterBar';
import NoteCard from '../components/notes/NoteCard';

export default function AllNotes() {
  const { filteredNotes, notes, viewMode, openNewNoteModal, clearFilters, searchQuery } = useNotes();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Page Title & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-indigo-500" />
            All Notes
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Browse, search, and manage your complete note collection.
          </p>
        </div>

        <button
          onClick={() => openNewNoteModal()}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/25 active:scale-95 transition-all self-start sm:self-auto"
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
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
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
        <div className="py-20 text-center rounded-3xl border border-dashed border-gray-300 dark:border-gray-800 bg-white/40 dark:bg-gray-900/20 backdrop-blur-sm p-8">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center mx-auto mb-4 shadow-inner">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            {notes.length === 0 ? 'No notes in your workspace' : 'No matching notes found'}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">
            {notes.length === 0
              ? 'Get started by creating your very first note to capture ideas, plans, and meeting notes.'
              : `We couldn't find any notes matching your active filters. Try modifying your search query or reset filters.`}
          </p>
          <div className="flex items-center justify-center gap-3">
            {notes.length === 0 ? (
              <button
                onClick={() => openNewNoteModal()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Create Your First Note</span>
              </button>
            ) : (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset All Filters</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
