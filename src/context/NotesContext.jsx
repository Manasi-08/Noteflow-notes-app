import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { storage } from '../utils/storage';
import { INITIAL_NOTES, INITIAL_CATEGORIES, INITIAL_ACTIVITIES } from '../utils/sampleData';
import { useToast } from './ToastContext';

const NotesContext = createContext();

export function NotesProvider({ children }) {
  const toast = useToast();

  // Primary State
  const [notes, setNotes] = useState(() => storage.get('notes', INITIAL_NOTES));
  const [categories, setCategories] = useState(() => storage.get('categories', INITIAL_CATEGORIES));
  const [activities, setActivities] = useState(() => storage.get('activities', INITIAL_ACTIVITIES));
  const [viewMode, setViewMode] = useState(() => storage.get('view_mode', 'grid')); // 'grid' | 'list'

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const [filterFavorite, setFilterFavorite] = useState(false);
  const [filterPinned, setFilterPinned] = useState(false);
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'updated' | 'title-asc' | 'title-desc'

  // Modal / Drawer States
  const [editingNote, setEditingNote] = useState(null); // null or note object (or { isNew: true, category: '...' })
  const [viewingNote, setViewingNote] = useState(null); // null or note object
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, note: null });
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Sync to Storage
  useEffect(() => {
    storage.set('notes', notes);
  }, [notes]);

  useEffect(() => {
    storage.set('categories', categories);
  }, [categories]);

  useEffect(() => {
    storage.set('activities', activities);
  }, [activities]);

  useEffect(() => {
    storage.set('view_mode', viewMode);
  }, [viewMode]);

  // Helper to log user action in activity feed
  const logActivity = useCallback((type, noteTitle) => {
    const newActivity = {
      id: 'act-' + Date.now(),
      type, // 'create' | 'update' | 'delete' | 'pin' | 'unpin' | 'favorite' | 'unfavorite'
      noteTitle: noteTitle.length > 40 ? noteTitle.substring(0, 37) + '...' : noteTitle,
      timestamp: new Date().toISOString()
    };
    setActivities(prev => [newActivity, ...prev.slice(0, 19)]); // keep recent 20
  }, []);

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
      color: noteData.color || 'default',
      createdAt: now,
      updatedAt: now,
    };

    setNotes(prev => [newNote, ...prev]);
    logActivity('create', newNote.title);
    toast.success(`"${newNote.title}" created successfully!`, 'Note Created');
    return newNote;
  }, [logActivity, toast]);

  const updateNote = useCallback((id, updatedFields) => {
    const now = new Date().toISOString();
    let updatedTitle = '';

    setNotes(prev => prev.map(note => {
      if (note.id === id) {
        updatedTitle = updatedFields.title || note.title;
        return {
          ...note,
          ...updatedFields,
          updatedAt: now
        };
      }
      return note;
    }));

    // If currently viewing or editing this note, update that reference too
    setViewingNote(prev => prev && prev.id === id ? { ...prev, ...updatedFields, updatedAt: now } : prev);
    logActivity('update', updatedTitle);
    toast.info('Changes saved automatically', 'Saved');
  }, [logActivity, toast]);

  const deleteNote = useCallback((id) => {
    const noteToDelete = notes.find(n => n.id === id);
    if (!noteToDelete) return;

    setNotes(prev => prev.filter(n => n.id !== id));
    if (viewingNote?.id === id) setViewingNote(null);
    if (editingNote?.id === id) setEditingNote(null);
    setDeleteModal({ isOpen: false, note: null });

    logActivity('delete', noteToDelete.title);
    toast.error(`"${noteToDelete.title}" has been deleted.`, 'Note Deleted');
  }, [notes, viewingNote, editingNote, logActivity, toast]);

  const togglePin = useCallback((id) => {
    setNotes(prev => prev.map(note => {
      if (note.id === id) {
        const nextState = !note.isPinned;
        logActivity(nextState ? 'pin' : 'unpin', note.title);
        toast.info(nextState ? `Pinned "${note.title}"` : `Unpinned "${note.title}"`);
        return { ...note, isPinned: nextState, updatedAt: new Date().toISOString() };
      }
      return note;
    }));
  }, [logActivity, toast]);

  const toggleFavorite = useCallback((id) => {
    setNotes(prev => prev.map(note => {
      if (note.id === id) {
        const nextState = !note.isFavorite;
        logActivity(nextState ? 'favorite' : 'unfavorite', note.title);
        toast.info(nextState ? `Added "${note.title}" to favorites` : `Removed "${note.title}" from favorites`);
        return { ...note, isFavorite: nextState, updatedAt: new Date().toISOString() };
      }
      return note;
    }));
  }, [logActivity, toast]);

  // Category Management
  const addCategory = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return false;
    
    // Check duplicate
    if (categories.some(c => c.name.toLowerCase() === trimmed.toLowerCase())) {
      toast.warning(`Category "${trimmed}" already exists.`);
      return false;
    }

    const colorPalettes = [
      { color: 'from-blue-500 to-indigo-600', textColor: 'text-blue-500', bgLight: 'bg-blue-50 dark:bg-blue-950/40' },
      { color: 'from-emerald-500 to-teal-600', textColor: 'text-emerald-500', bgLight: 'bg-emerald-50 dark:bg-emerald-950/40' },
      { color: 'from-purple-500 to-pink-600', textColor: 'text-purple-500', bgLight: 'bg-purple-50 dark:bg-purple-950/40' },
      { color: 'from-amber-500 to-orange-600', textColor: 'text-amber-500', bgLight: 'bg-amber-50 dark:bg-amber-950/40' },
      { color: 'from-cyan-500 to-blue-600', textColor: 'text-cyan-500', bgLight: 'bg-cyan-50 dark:bg-cyan-950/40' },
      { color: 'from-rose-500 to-red-600', textColor: 'text-rose-500', bgLight: 'bg-rose-50 dark:bg-rose-950/40' }
    ];
    const randomPalette = colorPalettes[categories.length % colorPalettes.length];

    const newCat = {
      id: trimmed.toLowerCase().replace(/\s+/g, '-'),
      name: trimmed,
      ...randomPalette
    };

    setCategories(prev => [...prev, newCat]);
    toast.success(`Category "${trimmed}" created!`);
    return true;
  }, [categories, toast]);

  const deleteCategory = useCallback((catName) => {
    setCategories(prev => prev.filter(c => c.name.toLowerCase() !== catName.toLowerCase()));
    // Re-assign existing notes with this category to 'Work' or 'General'
    setNotes(prev => prev.map(note => {
      if (note.category.toLowerCase() === catName.toLowerCase()) {
        return { ...note, category: 'Work' };
      }
      return note;
    }));
    toast.info(`Category "${catName}" removed. Associated notes moved to Work.`);
  }, [toast]);

  // Reset & Clear utilities
  const resetToSampleData = useCallback(() => {
    setNotes(INITIAL_NOTES);
    setCategories(INITIAL_CATEGORIES);
    setActivities(INITIAL_ACTIVITIES);
    storage.set('notes', INITIAL_NOTES);
    storage.set('categories', INITIAL_CATEGORIES);
    storage.set('activities', INITIAL_ACTIVITIES);
    toast.success('Reset all notes and categories to default sample data.');
  }, [toast]);

  const clearAllNotes = useCallback(() => {
    setNotes([]);
    setActivities([]);
    storage.set('notes', []);
    storage.set('activities', []);
    toast.warning('All notes have been cleared.');
  }, [toast]);

  // Derived Filtered & Sorted Notes
  const filteredNotes = useMemo(() => {
    let result = [...notes];

    // Search query filter (title + content + tags)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(note => 
        note.title.toLowerCase().includes(q) ||
        note.content.toLowerCase().includes(q) ||
        note.category.toLowerCase().includes(q) ||
        (note.tags && note.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(note => note.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Tag filter
    if (selectedTag && selectedTag !== 'all') {
      result = result.filter(note => note.tags && note.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase()));
    }

    // Favorite filter
    if (filterFavorite) {
      result = result.filter(note => note.isFavorite);
    }

    // Pinned filter
    if (filterPinned) {
      result = result.filter(note => note.isPinned);
    }

    // Sorting
    result.sort((a, b) => {
      // If we are on general view, pinned notes always float on top unless explicit custom alphabetical sort is active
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
      if (sortBy === 'title-asc') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'title-desc') {
        return b.title.localeCompare(a.title);
      }
      return 0;
    });

    return result;
  }, [notes, searchQuery, selectedCategory, selectedTag, filterFavorite, filterPinned, sortBy]);

  // Statistics
  const stats = useMemo(() => {
    const total = notes.length;
    const pinned = notes.filter(n => n.isPinned).length;
    const favorites = notes.filter(n => n.isFavorite).length;
    const catCount = categories.length;

    // Recently created (sorted strictly by createdAt desc)
    const recentCreated = [...notes].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);

    // Recently updated (sorted strictly by updatedAt desc)
    const recentUpdated = [...notes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 4);

    // Category breakdown with counts
    const categoryCounts = categories.map(cat => ({
      ...cat,
      count: notes.filter(n => n.category.toLowerCase() === cat.name.toLowerCase()).length
    }));

    // All unique tags with counts
    const tagMap = {};
    notes.forEach(note => {
      (note.tags || []).forEach(tag => {
        tagMap[tag] = (tagMap[tag] || 0) + 1;
      });
    });
    const allTags = Object.entries(tagMap).map(([tag, count]) => ({ tag, count }));

    return {
      total,
      pinned,
      favorites,
      categoriesCount: catCount,
      recentCreated,
      recentUpdated,
      categoryCounts,
      allTags
    };
  }, [notes, categories]);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedTag('all');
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
      color: 'default'
    });
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        filteredNotes,
        categories,
        activities,
        stats,
        viewMode,
        setViewMode,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedTag,
        setSelectedTag,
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
