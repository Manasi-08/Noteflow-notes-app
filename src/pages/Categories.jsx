import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FolderTree, 
  Plus, 
  Trash2, 
  FileText, 
  ArrowRight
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
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <FolderTree className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            Categories
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-1">
            Organize and group your notes into dedicated topics.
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

      {/* Add Category Form Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
          Create New Category
        </h3>
        <form onSubmit={handleCreateCategory} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <input
            type="text"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="Enter category name (e.g. Finance, Architecture, Projects)..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-gray-900 text-slate-900 dark:text-white placeholder-slate-400 text-xs sm:text-sm border border-slate-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={!newCatName.trim()}
            className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all shrink-0 flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </form>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const catNotes = notes.filter((n) => n.category.toLowerCase() === cat.name.toLowerCase());
          const isDefault = ['work', 'personal', 'ideas'].includes(cat.name.toLowerCase());

          return (
            <div
              key={cat.id || cat.name}
              className="flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {cat.name}
                  </h3>

                  {!isDefault && categories.length > 1 && (
                    <button
                      onClick={() => setDeleteDialog({ isOpen: true, categoryName: cat.name })}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                      title="Delete category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <p className="text-xs text-slate-500 dark:text-gray-400 mb-4">
                  {catNotes.length} {catNotes.length === 1 ? 'note' : 'notes'} filed under this category.
                </p>

                {/* Previews of notes in this category */}
                <div className="space-y-1.5 mb-5">
                  {catNotes.slice(0, 3).map((n) => (
                    <div 
                      key={n.id}
                      onClick={() => handleNavigateToCategory(cat.name)}
                      className="flex items-center gap-2 text-xs text-slate-600 dark:text-gray-300 hover:text-indigo-600 cursor-pointer truncate"
                    >
                      <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{n.title}</span>
                    </div>
                  ))}
                  {catNotes.length === 0 && (
                    <p className="text-xs italic text-slate-400">No notes in this category yet.</p>
                  )}
                </div>
              </div>

              {/* View Notes Button */}
              <button
                onClick={() => handleNavigateToCategory(cat.name)}
                className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/50 transition-colors"
              >
                <span>View {cat.name} Notes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Delete Category Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        title={`Delete "${deleteDialog.categoryName}" category?`}
        message="Notes associated with this category will not be lost; they will be safely reassigned to Work."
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
