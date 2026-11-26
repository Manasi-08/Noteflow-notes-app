import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { NotesProvider } from './context/NotesContext';
import MainLayout from './layouts/MainLayout';

import Dashboard from './pages/Dashboard';
import AllNotes from './pages/AllNotes';
import PinnedNotes from './pages/PinnedNotes';
import Favorites from './pages/Favorites';
import Categories from './pages/Categories';
import Settings from './pages/Settings';
import InterviewGuide from './pages/InterviewGuide';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <NotesProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="notes" element={<AllNotes />} />
                <Route path="pinned" element={<PinnedNotes />} />
                <Route path="favorites" element={<Favorites />} />
                <Route path="categories" element={<Categories />} />
                <Route path="settings" element={<Settings />} />
                <Route path="interview-guide" element={<InterviewGuide />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </NotesProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
