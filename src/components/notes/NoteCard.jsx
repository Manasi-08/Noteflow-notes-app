import React, { useState, useRef, useEffect } from 'react';
import { 
  Pin, 
  Star, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Download, 
  Clock, 
  Eye
} from 'lucide-react';
import { useNotes } from '../../context/NotesContext';
import { formatRelativeTime } from '../../utils/dateUtils';
import { exportNoteAsTxt } from '../../utils/exportUtils';

export default function NoteCard({ note, isListView = false }) {
  const { 
    setViewingNote, 
    setEditingNote, 
    setDeleteModal, 
    togglePin, 
    toggleFavorite,
    categories 
  } = useNotes();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categoryObj = categories.find((c) => c.name.toLowerCase() === (note.category || '').toLowerCase());
  const categoryBadgeStyle = categoryObj?.color || 'bg-slate-100 text-slate-700 dark:bg-gray-800 dark:text-gray-300';

  if (isListView) {
    return (
      <div className="group flex items-center justify-between p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 hover:border-indigo-400 dark:hover:border-indigo-500/50 shadow-sm transition-all duration-150">
        <div 
          onClick={() => setViewingNote(note)}
          className="flex-1 min-w-0 pr-4 cursor-pointer flex items-center gap-3 sm:gap-4"
        >
          {/* Pin & Favorite Buttons */}
          <div className="shrink-0 flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                togglePin(note.id);
              }}
              className={`p-1.5 rounded-lg transition-colors ${
                note.isPinned 
                  ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400' 
                  : 'text-slate-300 dark:text-gray-600 hover:text-slate-500'
              }`}
              title={note.isPinned ? 'Pinned note' : 'Pin note'}
            >
              <Pin className={`w-4 h-4 ${note.isPinned ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(note.id);
              }}
              className={`p-1.5 rounded-lg transition-colors ${
                note.isFavorite 
                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' 
                  : 'text-slate-300 dark:text-gray-600 hover:text-slate-500'
              }`}
              title={note.isFavorite ? 'Favorite note' : 'Add to favorites'}
            >
              <Star className={`w-4 h-4 ${note.isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {note.title}
              </h3>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${categoryBadgeStyle}`}>
                {note.category}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-gray-400 truncate mt-0.5">
              {note.content.replace(/[#*`>_-]/g, '').slice(0, 100) || 'No content written'}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-400 dark:text-gray-500 shrink-0">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatRelativeTime(note.updatedAt)}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setViewingNote(note)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
            title="View note"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => setEditingNote(note)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
            title="Edit note"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => exportNoteAsTxt(note)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors hidden sm:inline-block"
            title="Export as TXT"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteModal({ isOpen: true, note })}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            title="Delete note"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // Grid View Card
  return (
    <div className="group relative flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 hover:border-indigo-400 dark:hover:border-indigo-500/50 shadow-sm hover:shadow-md transition-all duration-200">
      
      {/* Top Bar: Category badge & Actions */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${categoryBadgeStyle}`}>
            {note.category}
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => togglePin(note.id)}
              className={`p-1.5 rounded-lg transition-colors ${
                note.isPinned 
                  ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400' 
                  : 'text-slate-300 dark:text-gray-600 hover:text-slate-500'
              }`}
              title={note.isPinned ? 'Pinned' : 'Pin note'}
            >
              <Pin className={`w-4 h-4 ${note.isPinned ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={() => toggleFavorite(note.id)}
              className={`p-1.5 rounded-lg transition-colors ${
                note.isFavorite 
                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' 
                  : 'text-slate-300 dark:text-gray-600 hover:text-slate-500'
              }`}
              title={note.isFavorite ? 'Favorite' : 'Add to favorites'}
            >
              <Star className={`w-4 h-4 ${note.isFavorite ? 'fill-current' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
                title="Options"
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full mt-1 w-36 bg-white dark:bg-[#1A2234] rounded-xl shadow-lg border border-slate-200 dark:border-gray-700 py-1.5 z-20 text-xs">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setViewingNote(note);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-gray-800"
                  >
                    <Eye className="w-3.5 h-3.5 text-indigo-500" /> View
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setEditingNote(note);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-gray-800"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-indigo-500" /> Edit
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      exportNoteAsTxt(note);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-gray-800"
                  >
                    <Download className="w-3.5 h-3.5 text-indigo-500" /> Export TXT
                  </button>
                  <div className="h-px bg-slate-100 dark:bg-gray-700 my-1" />
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setDeleteModal({ isOpen: true, note });
                    }}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Note Title & Content Preview */}
        <div 
          onClick={() => setViewingNote(note)}
          className="cursor-pointer space-y-2"
        >
          <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {note.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 line-clamp-3 leading-relaxed">
            {note.content.replace(/[#*`>_-]/g, '') || 'Empty note'}
          </p>
        </div>
      </div>

      {/* Tags & Timestamp Footer */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-gray-800 flex flex-col gap-2">
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            {note.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400"
              >
                #{tag}
              </span>
            ))}
            {note.tags.length > 3 && (
              <span className="text-[10px] text-slate-400 font-medium">
                +{note.tags.length - 3}
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatRelativeTime(note.updatedAt)}
          </span>
          <button
            onClick={() => setViewingNote(note)}
            className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
          >
            Open note →
          </button>
        </div>
      </div>

    </div>
  );
}
