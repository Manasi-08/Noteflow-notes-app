import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Save, 
  Pin, 
  Star, 
  Tag as TagIcon, 
  Bold, 
  Italic, 
  List, 
  Heading, 
  Code, 
  Clock
} from 'lucide-react';
import { useNotes } from '../../context/NotesContext';
import { formatFullDate } from '../../utils/dateUtils';

export default function NoteEditorModal() {
  const { 
    editingNote, 
    setEditingNote, 
    createNote, 
    updateNote, 
    categories 
  } = useNotes();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Work');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [saveStatus, setSaveStatus] = useState('Saved');

  const textareaRef = useRef(null);
  const autoSaveTimerRef = useRef(null);

  // Load note data when modal opens
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || '');
      setContent(editingNote.content || '');
      setCategory(editingNote.category || 'Work');
      setTags(editingNote.tags || []);
      setIsPinned(Boolean(editingNote.isPinned));
      setIsFavorite(Boolean(editingNote.isFavorite));
      setSaveStatus('Saved');
    }
  }, [editingNote]);

  // Debounced auto-save for existing notes (1000ms delay)
  useEffect(() => {
    if (!editingNote || editingNote.isNew) return;

    setSaveStatus('Saving changes...');

    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = setTimeout(() => {
      updateNote(editingNote.id, {
        title: title || 'Untitled Note',
        content,
        category,
        tags,
        isPinned,
        isFavorite,
      });
      setSaveStatus('All changes saved');
    }, 1000);

    return () => {
      if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    };
  }, [title, content, category, tags, isPinned, isFavorite, editingNote, updateNote]);

  if (!editingNote) return null;

  // Insert markdown formatting tags into textarea
  const insertFormatting = (prefix, suffix = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end) || 'text';
    const replacement = `${prefix}${selectedText}${suffix}`;

    const newContent = content.substring(0, start) + replacement + content.substring(end);
    setContent(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selectedText.length);
    }, 10);
  };

  const handleAddTag = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const cleanTag = tagInput.trim().replace(/^#/, '');
      if (cleanTag && !tags.includes(cleanTag)) {
        setTags([...tags, cleanTag]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSaveAndClose = () => {
    if (editingNote.isNew) {
      createNote({
        title: title.trim() || 'Untitled Note',
        content,
        category,
        tags,
        isPinned,
        isFavorite,
      });
    } else {
      updateNote(editingNote.id, {
        title: title.trim() || 'Untitled Note',
        content,
        category,
        tags,
        isPinned,
        isFavorite,
      });
    }
    setEditingNote(null);
  };

  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setEditingNote(null)}
      />

      {/* Editor Modal Window */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border border-slate-200 dark:border-gray-800 flex flex-col max-h-[90vh] overflow-hidden z-10">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900/50">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              {editingNote.isNew ? 'Create Note' : 'Edit Note'}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-gray-400">
              <span className={`w-2 h-2 rounded-full ${saveStatus === 'Saving changes...' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'}`} />
              <span>{saveStatus}</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Pin Toggle Button */}
            <button
              onClick={() => setIsPinned(!isPinned)}
              className={`p-2 rounded-lg transition-colors ${
                isPinned 
                  ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400' 
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800'
              }`}
              title={isPinned ? 'Unpin note' : 'Pin to top'}
            >
              <Pin className={`w-4 h-4 ${isPinned ? 'fill-current' : ''}`} />
            </button>

            {/* Favorite Toggle Button */}
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-lg transition-colors ${
                isFavorite 
                  ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400' 
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800'
              }`}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={() => setEditingNote(null)}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
              title="Close editor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Editor Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {/* Note Title Input */}
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title..."
              maxLength={120}
              className="w-full text-xl sm:text-2xl font-bold bg-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none border-b border-transparent focus:border-indigo-400 dark:focus:border-indigo-600 pb-2 transition-colors"
            />
          </div>

          {/* Category & Tags Selector Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {/* Category Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-gray-400">Category:</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="text-xs font-medium py-1.5 px-3 rounded-lg bg-slate-100 dark:bg-gray-800 text-slate-800 dark:text-gray-200 border border-slate-200 dark:border-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {categories.map((cat) => (
                  <option key={cat.id || cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags Input */}
            <div className="flex-1 min-w-[200px] flex items-center flex-wrap gap-1.5 bg-slate-50 dark:bg-gray-900/60 p-1.5 rounded-lg border border-slate-200 dark:border-gray-800">
              <TagIcon className="w-3.5 h-3.5 text-slate-400 ml-1.5 shrink-0" />
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-indigo-900 dark:hover:text-white"
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder={tags.length === 0 ? "Add tags (press Enter)..." : "+ tag"}
                className="bg-transparent text-xs text-slate-800 dark:text-gray-200 placeholder-slate-400 focus:outline-none px-1 flex-1 min-w-[80px]"
              />
            </div>
          </div>

          {/* Simple Formatting Helpers Toolbar */}
          <div className="flex items-center flex-wrap gap-1 p-1.5 bg-slate-100 dark:bg-gray-800/60 rounded-lg border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-gray-300">
            <button
              type="button"
              onClick={() => insertFormatting('**', '**')}
              className="p-1.5 rounded hover:bg-white dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title="Bold"
            >
              <Bold className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => insertFormatting('*', '*')}
              className="p-1.5 rounded hover:bg-white dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title="Italic"
            >
              <Italic className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => insertFormatting('### ')}
              className="p-1.5 rounded hover:bg-white dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title="Heading"
            >
              <Heading className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => insertFormatting('- ')}
              className="p-1.5 rounded hover:bg-white dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title="Bullet list"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => insertFormatting('`', '`')}
              className="p-1.5 rounded hover:bg-white dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title="Code span"
            >
              <Code className="w-4 h-4" />
            </button>
          </div>

          {/* Note Content Text Area */}
          <div>
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note content here..."
              className="w-full h-72 sm:h-80 bg-transparent text-sm leading-relaxed text-slate-800 dark:text-gray-200 placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none resize-none font-sans"
            />
          </div>
        </div>

        {/* Footer: Word count, timestamps & Save button */}
        <div className="px-5 py-3.5 bg-slate-50 dark:bg-gray-900/50 border-t border-slate-200 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-4 text-slate-400 dark:text-gray-500">
            <span>{wordCount} words</span>
            <span>{charCount} characters</span>
            {editingNote.createdAt && (
              <span className="hidden sm:inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Created {formatFullDate(editingNote.createdAt)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditingNote(null)}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveAndClose}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>{editingNote.isNew ? 'Create Note' : 'Done'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
