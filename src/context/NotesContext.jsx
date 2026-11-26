import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { storage } from '../utils/storage';
import { INITIAL_NOTES, INITIAL_CATEGORIES } from '../utils/sampleData';
import { useToast } from './ToastContext';

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const toast = useToast();

  // 1. Core State (Saved in LocalStorage)
  const [notes, setNotes] = useState(() => storage.get('notes', INITIAL_NOTES));
  const [categories, setCategories] = useState(() => storage.get('categories', INITIAL_CATEGORIES));
  const [viewMode, setViewMode] = useState(() => storage.get('view_mode', 'grid')); // 'grid' | 'list'

  // 2. Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filterFavorite, setFilterFavorite] = useState(false);
  const [filterPinned, setFilterPinned] = useState(false);
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'updated'

  // 3. Modal States
  const [editingNote, setEditingNote] = useState(null); // null or note object
  const [viewingNote, setViewingNote] = useState(null); // null or note object
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, note: null });
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Sync state to LocalStorage
  useEffect(() => {
    storage.set('notes', notes);
  }, [notes]);

  useEffect(() => {
    storage.set('categories', categories);
  }, [categories]);

  useEffect(() => {
    storage.set('view_mode', viewMode);
  }, [viewMode]);

  // CRUD Operations
  const createNote = useCallback((noteData) => {
    const now = new Date().toISOString();
    const newNote = {
      id: uuidv4(),
      title: noteData.title?.trim() || 'Untitled Note',
      content: noteData.content || '',
      category: noteData.category || 'Work',
      tags: Array.isArray(noteData.tags) ? noteData.tags : [],
      isPinned: Boolean(noteData.isPinned),
      isFavorite: Boolean(noteData.isFavorite),
      createdAt: now,
      updatedAt: now,
    };

    setNotes((prevNotes) => [newNote, ...prevNotes]);
    toast.success(`Note "${newNote.title}" created successfully!`);
    return newNote;
  }, [toast]);

  const updateNote = useCallback((id, updatedFields) => {
    const now = new Date().toISOString();

    setNotes((prevNotes) =>
      prevNotes.map((note) => {
        if (note.id === id) {
          return {
            ...note,
            ...updatedFields,
            updatedAt: now,
          };
        }
        return note;
      })
    );

    // Keep viewing modal synced if open
    setViewingNote((prev) => (prev && prev.id === id ? { ...prev, ...updatedFields, updatedAt: now } : prev));
  }, []);

  const deleteNote = useCallback((id) => {
    const noteToDelete = notes.find((n) => n.id === id);
    if (!noteToDelete) return;

    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (viewingNote?.id === id) setViewingNote(null);
    if (editingNote?.id === id) setEditingNote(null);
    setDeleteModal({ isOpen: false, note: null });

    toast.error(`"${noteToDelete.title}" deleted.`);
  }, [notes, viewingNote, editingNote, toast]);

  const togglePin = useCallback((id) => {
    setNotes((prev) =>
      prev.map((note) => {
        if (note.id === id) {
          const nextState = !note.isPinned;
          toast.info(nextState ? `Pinned "${note.title}"` : `Unpinned "${note.title}"`);
          return { ...note, isPinned: nextState, updatedAt: new Date().toISOString() };
        }
        return note;
      })
    );
  }, [toast]);

  const toggleFavorite = useCallback((id) => {
    setNotes((prev) =>
      prev.map((note) => {
        if (note.id === id) {
          const nextState = !note.isFavorite;
          toast.info(nextState ? `Added "${note.title}" to favorites` : `Removed "${note.title}" from favorites`);
          return { ...note, isFavorite: nextState, updatedAt: new Date().toISOString() };
        }
        return note;
      })
    );
  }, [toast]);

  // Category Management
  const addCategory = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return false;

    if (categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      toast.warning(`Category "${trimmed}" already exists.`);
      return false;
    }

    const colorClasses = [
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-800',
      'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-800',
      'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-800',
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800'
    ];
    const assignedColor = colorClasses[categories.length % colorClasses.length];

    const newCategory = {
      id: trimmed.toLowerCase().replace(/\s+/g, '-'),
      name: trimmed,
      color: assignedColor
    };

    setCategories((prev) => [...prev, newCategory]);
    toast.success(`Category "${trimmed}" created!`);
    return true;
  }, [categories, toast]);

  const deleteCategory = useCallback((catName) => {
    setCategories((prev) => prev.filter((c) => c.name.toLowerCase() !== catName.toLowerCase()));
    // Safely reassign existing notes with this category to 'Work'
    setNotes((prev) =>
      prev.map((note) => {
        if (note.category.toLowerCase() === catName.toLowerCase()) {
          return { ...note, category: 'Work' };
        }
        return note;
      })
    );
    toast.info(`Category "${catName}" removed. Notes moved to Work.`);
  }, [toast]);

  // Reset utilities
  const resetToSampleData = useCallback(() => {
    setNotes(INITIAL_NOTES);
    setCategories(INITIAL_CATEGORIES);
    storage.set('notes', INITIAL_NOTES);
    storage.set('categories', INITIAL_CATEGORIES);
    toast.success('Reset to starter notes.');
  }, [toast]);

  const clearAllNotes = useCallback(() => {
    setNotes([]);
    storage.set('notes', []);
    toast.warning('All notes have been cleared.');
  }, [toast]);

  // 4. Derived & Calculated Statistics (100% Real from Notes)
  const stats = useMemo(() => {
    const total = notes.length;
    const pinned = notes.filter((n) => n.isPinned).length;
    const favorites = notes.filter((n) => n.isFavorite).length;
    const categoriesCount = categories.length;

    // Recently updated notes (sorted strictly by updatedAt desc)
    const recentUpdated = [...notes]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 4);

    return {
      total,
      pinned,
      favorites,
      categoriesCount,
      recentUpdated,
    };
  }, [notes, categories]);

  // 5. Filtered & Sorted Notes
  const filteredNotes = useMemo(() => {
    let result = [...notes];

    // Search query filter (title + content + tags)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (note) =>
          note.title.toLowerCase().includes(q) ||
          note.content.toLowerCase().includes(q) ||
          note.category.toLowerCase().includes(q) ||
          (note.tags && note.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter((note) => note.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Favorite filter
    if (filterFavorite) {
      result = result.filter((note) => note.isFavorite);
    }

    // Pinned filter
    if (filterPinned) {
      result = result.filter((note) => note.isPinned);
    }

    // Sorting
    result.sort((a, b) => {
      // Pinned notes always float to top on default sort
      if (sortBy === 'newest') {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === 'oldest') {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (sortBy === 'updated') {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      }
      return 0;
    });

    return result;
  }, [notes, searchQuery, selectedCategory, filterFavorite, filterPinned, sortBy]);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setFilterFavorite(false);
    setFilterPinned(false);
    setSortBy('newest');
  }, []);

  const openNewNoteModal = useCallback((defaultCategory = 'Work') => {
    setEditingNote({
      id: null,
      isNew: true,
      title: '',
      content: '',
      category: defaultCategory,
      tags: [],
      isPinned: false,
      isFavorite: false,
    });
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        filteredNotes,
        categories,
        stats,
        viewMode,
        setViewMode,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        filterFavorite,
        setFilterFavorite,
        filterPinned,
        setFilterPinned,
        sortBy,
        setSortBy,
        clearFilters,
        editingNote,
        setEditingNote,
        viewingNote,
        setViewingNote,
        deleteModal,
        setDeleteModal,
        isSearchModalOpen,
        setIsSearchModalOpen,
        createNote,
        updateNote,
        deleteNote,
        togglePin,
        toggleFavorite,
        addCategory,
        deleteCategory,
        resetToSampleData,
        clearAllNotes,
        openNewNoteModal,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}
