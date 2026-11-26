import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import MobileNav from '../components/layout/MobileNav';
import NoteEditorModal from '../components/notes/NoteEditorModal';
import NoteViewModal from '../components/notes/NoteViewModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import QuickSearchModal from '../components/search/QuickSearchModal';
import { useNotes } from '../context/NotesContext';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';

export default function MainLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { 
    deleteModal, 
    setDeleteModal, 
    deleteNote, 
    setIsSearchModalOpen, 
    openNewNoteModal 
  } = useNotes();

  // Register Global Keyboard Shortcuts
  // Ctrl+K -> Quick Search
  useKeyboardShortcut('k', () => setIsSearchModalOpen(true), { ctrlOrCmd: true });
  // Ctrl+N -> Create New Note
  useKeyboardShortcut('n', () => openNewNoteModal(), { ctrlOrCmd: true });

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50 dark:bg-[#0B0F19] text-gray-900 dark:text-gray-100">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Drawer */}
      <MobileNav 
        isOpen={mobileNavOpen} 
        onClose={() => setMobileNavOpen(false)} 
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Global Header */}
        <Header onOpenMobileNav={() => setMobileNavOpen(true)} />

        {/* Page View Container */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Global Modals */}
      <NoteEditorModal />
      <NoteViewModal />
      <QuickSearchModal />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={deleteModal.isOpen}
        title="Delete this note?"
        message={`Are you sure you want to permanently delete "${deleteModal.note?.title}"? This action cannot be reversed.`}
        confirmText="Yes, Delete Note"
        confirmVariant="danger"
        onConfirm={() => deleteModal.note && deleteNote(deleteModal.note.id)}
        onCancel={() => setDeleteModal({ isOpen: false, note: null })}
      />
    </div>
  );
}
