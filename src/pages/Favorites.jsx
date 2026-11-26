import React from 'react';
import { Star, Plus } from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import FilterBar from '../components/notes/FilterBar';
import NoteCard from '../components/notes/NoteCard';

export default function Favorites() {
  const { notes, viewMode, openNewNoteModal, searchQuery } = useNotes();

  // Filter only favorite notes
  const favoriteNotes = notes.filter(n => n.isFavorite && (
    !searchQuery ||
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.category.toLowerCase().includes(searchQuery.toLowerCase())
  ));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Star className="w-7 h-7 text-amber-500 fill-amber-500" />
            Favorite Notes
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Your personal bookmarks and most cherished notes.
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

      <FilterBar hideCategoryFilter={false} />

      {/* Grid or List */}
      {favoriteNotes.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {favoriteNotes.map((note) => (
              <NoteCard key={note.id} note={note} isListView={false} />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {favoriteNotes.map((note) => (
              <NoteCard key={note.id} note={note} isListView={true} />
            ))}
          </div>
        )
      ) : (
        <div className="py-20 text-center rounded-3xl border border-dashed border-gray-300 dark:border-gray-800 bg-white/40 dark:bg-gray-900/20 backdrop-blur-sm p-8">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            No favorite notes yet
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-6">
            Click the star icon on any note card or inside the note editor to mark it as a favorite.
          </p>
        </div>
      )}
    </div>
  );
}
