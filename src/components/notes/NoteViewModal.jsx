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
  Printer,
  Share2
} from 'lucide-react';
import { useNotes } from '../../context/NotesContext';
import { exportNoteAsTxt } from '../../utils/exportUtils';
import { formatFullDate, formatRelativeTime } from '../../utils/dateUtils';
import { useToast } from '../../context/ToastContext';
import { NOTE_COLOR_THEMES } from '../../utils/colorThemes';

export default function NoteViewModal() {
  const { 
    viewingNote, 
    setViewingNote, 
    setEditingNote, 
    setDeleteModal, 
    togglePin, 
    toggleFavorite 
  } = useNotes();
  const toast = useToast();

  if (!viewingNote) return null;

  const currentTheme = NOTE_COLOR_THEMES[viewingNote.color] || NOTE_COLOR_THEMES.default;

  const handleCopyContent = () => {
    navigator.clipboard.writeText(`${viewingNote.title}\n\n${viewingNote.content}`);
    toast.success('Note content copied to clipboard!');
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

  // Basic markdown parser for preview
  const renderFormattedContent = (text) => {
    if (!text) return <p className="italic text-gray-400">No content provided.</p>;

    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Headings
      if (line.startsWith('# ')) {
        return <h1 key={idx} className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-4 mb-2">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx} className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mt-3 mb-1.5">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx} className="text-base sm:text-lg font-bold text-indigo-500 mt-3 mb-1">{line.replace('### ', '')}</h3>;
      }
      // Blockquotes
      if (line.startsWith('> ')) {
        return (
          <blockquote key={idx} className="border-l-4 border-indigo-500 pl-4 py-1.5 my-2 italic text-gray-700 dark:text-gray-300 bg-black/5 dark:bg-white/5 rounded-r">
            {line.replace('> ', '')}
          </blockquote>
        );
      }
      // Bullet list
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <li key={idx} className="ml-5 list-disc text-gray-700 dark:text-gray-300 my-0.5">
            {line.substring(2)}
          </li>
        );
      }
      // Checkbox list
      if (line.startsWith('- [ ] ') || line.startsWith('- [x] ')) {
        const isChecked = line.startsWith('- [x] ');
        return (
          <div key={idx} className="flex items-center gap-2 my-1 text-gray-700 dark:text-gray-300">
            <input type="checkbox" checked={isChecked} readOnly className="rounded text-indigo-600 focus:ring-0" />
            <span className={isChecked ? 'line-through text-gray-400' : ''}>{line.substring(6)}</span>
          </div>
        );
      }
      // Blank line
      if (!line.trim()) {
        return <div key={idx} className="h-2" />;
      }
      // Normal paragraph
      return <p key={idx} className="text-gray-700 dark:text-gray-300 leading-relaxed my-1">{line}</p>;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity no-print"
        onClick={() => setViewingNote(null)}
      />

      {/* Modal Card */}
      <div className={`relative w-full max-w-3xl ${currentTheme.bg} rounded-2xl shadow-2xl border ${currentTheme.border} flex flex-col max-h-[90vh] overflow-hidden animate-scale-up z-10 printable-content transition-colors duration-200`}>
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 dark:border-white/10 bg-black/5 dark:bg-black/20 no-print">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20">
              {viewingNote.category}
            </span>
            {viewingNote.isPinned && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center gap-1">
                <Pin className="w-3 h-3 fill-current" /> Pinned
              </span>
            )}
            {viewingNote.isFavorite && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" /> Favorite
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* Print / Save to PDF */}
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl text-gray-500 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              title="Print or Save as PDF"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              onClick={() => togglePin(viewingNote.id)}
              className={`p-2 rounded-xl transition-colors ${viewingNote.isPinned ? 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5'}`}
              title={viewingNote.isPinned ? 'Unpin note' : 'Pin note'}
            >
              <Pin className={`w-4 h-4 ${viewingNote.isPinned ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={() => toggleFavorite(viewingNote.id)}
              className={`p-2 rounded-xl transition-colors ${viewingNote.isFavorite ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5'}`}
              title={viewingNote.isFavorite ? 'Remove favorite' : 'Add to favorites'}
            >
              <Star className={`w-4 h-4 ${viewingNote.isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleCopyContent}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              title="Copy to clipboard"
            >
              <Copy className="w-4 h-4" />
            </button>

            <button
              onClick={() => exportNoteAsTxt(viewingNote)}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              title="Download as TXT"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={handleEdit}
              className="p-2 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              title="Edit Note"
            >
              <Edit3 className="w-4 h-4" />
            </button>

            <button
              onClick={handleDelete}
              className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              title="Delete Note"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-black/10 dark:bg-white/10 mx-1" />

            <button
              onClick={() => setViewingNote(null)}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content View */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            {viewingNote.title}
          </h1>

          {/* Tags */}
          {viewingNote.tags && viewingNote.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {viewingNote.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Formatted Text */}
          <div className="prose dark:prose-invert max-w-none text-sm sm:text-base leading-relaxed pt-2">
            {renderFormattedContent(viewingNote.content)}
          </div>
        </div>

        {/* Footer Meta */}
        <div className="px-6 py-3 bg-black/5 dark:bg-black/20 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between text-xs text-gray-400 no-print">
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

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 bg-black/5 dark:bg-white/10 hover:bg-black/10 transition-colors flex items-center gap-1"
            >
              <Printer className="w-3.5 h-3.5" /> Save PDF
            </button>
            <button
              onClick={handleEdit}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
            >
              Edit Note
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
