import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FolderTree, 
  Plus, 
  Trash2, 
  FileText, 
  ArrowRight,
  Layers,
  Sparkles
} from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function Categories() {
  const { 
    categories, 
    notes, 
    addCategory, 
    deleteCategory, 
    setSelectedCategory,
    openNewNoteModal 
  } = useNotes();
  const navigate = useNavigate();

  const [newCatName, setNewCatName] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, categoryName: '' });

  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const success = addCategory(newCatName.trim());
    if (success) setNewCatName('');
  };

  const handleNavigateToCategory = (catName) => {
    setSelectedCategory(catName);
    navigate('/notes');
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <FolderTree className="w-7 h-7 text-indigo-500" />
            Categories
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Organize notes into structured thematic spaces.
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

      {/* Add Category Form Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800/80 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          Create New Category
        </h3>
        <form onSubmit={handleCreateCategory} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Category name (e.g. Finance, Architecture, Book Summaries)..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={!newCatName.trim()}
            className="px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all shrink-0 flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </form>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const catNotes = notes.filter(n => n.category.toLowerCase() === cat.name.toLowerCase());
          const isDefault = ['work', 'personal', 'ideas'].includes(cat.name.toLowerCase());

          return (
            <div
              key={cat.id || cat.name}
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800/80 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-3.5 h-3.5 rounded-full bg-gradient-to-br ${cat.color || 'from-indigo-500 to-purple-600'} shadow-sm`} />
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">
                      {cat.name}
                    </h3>
                  </div>

                  {!isDefault && categories.length > 1 && (
                    <button
                      onClick={() => setDeleteDialog({ isOpen: true, categoryName: cat.name })}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                      title="Delete category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                  {catNotes.length} {catNotes.length === 1 ? 'note' : 'notes'} filed in this workspace.
                </p>

                {/* Snippets of notes inside this category */}
                <div className="space-y-2 mb-6">
                  {catNotes.slice(0, 3).map((n) => (
                    <div 
                      key={n.id}
                      onClick={() => handleNavigateToCategory(cat.name)}
                      className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 hover:text-indigo-500 cursor-pointer truncate"
                    >
                      <FileText className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span className="truncate">{n.title}</span>
                    </div>
                  ))}
                  {catNotes.length === 0 && (
                    <p className="text-xs italic text-gray-400">No notes in this category yet.</p>
                  )}
                </div>
              </div>

              {/* View Category Action Button */}
              <button
                onClick={() => handleNavigateToCategory(cat.name)}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/50 transition-colors"
              >
                <span>View {cat.name} Notes</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Delete Category Confirm Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title={`Delete "${deleteDialog.categoryName}" category?`}
        message="Notes associated with this category will not be lost; they will be moved to Work."
        confirmText="Yes, Delete Category"
        confirmVariant="danger"
        onConfirm={() => {
          deleteCategory(deleteDialog.categoryName);
          setDeleteDialog({ isOpen: false, categoryName: '' });
        }}
        onCancel={() => setDeleteDialog({ isOpen: false, categoryName: '' })}
      />
    </div>
  );
}
