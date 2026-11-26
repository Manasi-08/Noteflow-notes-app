import React from 'react';
import { 
  X, 
  Edit3, 
  Trash2, 
  Pin, 
  Star, 
  Download, 
  Calendar, 
  Clock, 
  Copy,
  Printer
} from 'lucide-react';
import { useNotes } from '../../context/NotesContext';
import { exportNoteAsTxt } from '../../utils/exportUtils';
import { formatFullDate, formatRelativeTime } from '../../utils/dateUtils';
import { useToast } from '../../context/ToastContext';

export default function NoteViewModal() {
  const { 
    viewingNote, 
    setViewingNote, 
    setEditingNote, 
    setDeleteModal, 
    togglePin, 
    toggleFavorite,
    categories 
  } = useNotes();
  const toast = useToast();

  if (!viewingNote) return null;

  const categoryObj = categories.find((c) => c.name.toLowerCase() === (viewingNote.category || '').toLowerCase());
  const categoryBadgeStyle = categoryObj?.color || 'bg-slate-100 text-slate-700 dark:bg-gray-800 dark:text-gray-300';

  const handleCopyContent = () => {
    navigator.clipboard.writeText(`${viewingNote.title}\n\n${viewingNote.content}`);
    toast.success('Note copied to clipboard!');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEdit = () => {
    const noteToEdit = { ...viewingNote };
    setViewingNote(null);
    setEditingNote(noteToEdit);
  };

  const handleDelete = () => {
    setDeleteModal({ isOpen: true, note: viewingNote });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity no-print"
        onClick={() => setViewingNote(null)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border border-slate-200 dark:border-gray-800 flex flex-col max-h-[90vh] overflow-hidden printable-content z-10">
        
        {/* Header Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900/50 no-print">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${categoryBadgeStyle}`}>
              {viewingNote.category}
            </span>
            {viewingNote.isPinned && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 flex items-center gap-1">
                <Pin className="w-3 h-3 fill-current" /> Pinned
              </span>
            )}
            {viewingNote.isFavorite && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" /> Favorite
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* Print / Save as PDF */}
            <button
              onClick={handlePrint}
              className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-200/60 dark:hover:bg-gray-800 transition-colors"
              title="Print or Save as PDF"
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Pin Toggle */}
            <button
              onClick={() => togglePin(viewingNote.id)}
              className={`p-2 rounded-lg transition-colors ${viewingNote.isPinned ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40' : 'text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800'}`}
              title={viewingNote.isPinned ? 'Unpin note' : 'Pin note'}
            >
              <Pin className={`w-4 h-4 ${viewingNote.isPinned ? 'fill-current' : ''}`} />
            </button>

            {/* Favorite Toggle */}
            <button
              onClick={() => toggleFavorite(viewingNote.id)}
              className={`p-2 rounded-lg transition-colors ${viewingNote.isFavorite ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800'}`}
              title={viewingNote.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={`w-4 h-4 ${viewingNote.isFavorite ? 'fill-current' : ''}`} />
            </button>

            {/* Copy */}
            <button
              onClick={handleCopyContent}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
              title="Copy content"
            >
              <Copy className="w-4 h-4" />
            </button>

            {/* Export TXT */}
            <button
              onClick={() => exportNoteAsTxt(viewingNote)}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
              title="Download as TXT"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Edit */}
            <button
              onClick={handleEdit}
              className="p-2 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
              title="Edit note"
            >
              <Edit3 className="w-4 h-4" />
            </button>

            {/* Delete */}
            <button
              onClick={handleDelete}
              className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              title="Delete note"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-slate-200 dark:bg-gray-800 mx-1" />

            <button
              onClick={() => setViewingNote(null)}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content View */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {viewingNote.title}
          </h1>

          {/* Tags */}
          {viewingNote.tags && viewingNote.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {viewingNote.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2.5 py-0.5 rounded bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Note Body Text */}
          <div className="pt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-gray-300 whitespace-pre-wrap font-sans">
            {viewingNote.content || <p className="italic text-slate-400">No content provided.</p>}
          </div>
        </div>

        {/* Footer Meta */}
        <div className="px-6 py-3 bg-slate-50 dark:bg-gray-900/50 border-t border-slate-200 dark:border-gray-800 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-gray-400 no-print">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Created {formatFullDate(viewingNote.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Updated {formatRelativeTime(viewingNote.updatedAt)}
            </span>
          </div>

          <button
            onClick={handleEdit}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
          >
            Edit Note
          </button>
        </div>

      </div>
    </div>
  );
}
